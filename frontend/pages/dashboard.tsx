// pages/dashboard.tsx
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import apiClient from '../lib/api';
import { FaSignOutAlt, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Ad {
  _id: string;
  title: string;
  description: string;
  isApproved: boolean;
  createdAt: string;
}

interface User {
  id: string;
  phone: string;
  accessCodeUsed: boolean;
  accessCodeExpiresAt?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        router.push('/login');
        return;
      }

      const userResponse = await apiClient.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(userResponse.data);

      const adsResponse = await apiClient.get('/ads/user/my-ads', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAds(adsResponse.data.ads);
    } catch (error) {
      toast.error('خطأ في تحميل البيانات');
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('phone');
    router.push('/');
  };

  const handleDeleteAd = async (adId: string) => {
    if (!window.confirm('هل متأكد من حذف هذا الإعلان؟')) return;

    try {
      const token = localStorage.getItem('authToken');
      await apiClient.delete(`/ads/${adId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAds(ads.filter((ad) => ad._id !== adId));
      toast.success('تم حذف الإعلان بنجاح');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'خطأ في حذف الإعلان');
    }
  };

  if (loading) {
    return <div className="text-center py-8">جارٍ التحميل...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-red-600">
            971 Market
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2"
          >
            <FaSignOutAlt /> تسجيل خروج
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {/* User Info */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">معلومات حسابك</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600 mb-1">رقم الهاتف</p>
              <p className="text-lg font-bold text-red-600">{user.phone}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">حالة الكود</p>
              <p className={user.accessCodeUsed ? 'text-lg font-bold text-green-600' : 'text-lg font-bold text-gray-600'}>
                {user.accessCodeUsed ? 'كود مفعل' : 'بدون كود'}
              </p>
              {user.accessCodeExpiresAt && (
                <p className="text-sm text-gray-500">
                  ينتهي في: {new Date(user.accessCodeExpiresAt).toLocaleDateString('ar-AE')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Ads Section */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">إعلاناتي</h2>
            <Link
              href="/ads/create"
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2"
            >
              <FaPlus /> إعلان جديد
            </Link>
          </div>

          {ads.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-lg text-gray-600 mb-4">لا توجد إعلانات حالياً</p>
              <Link
                href="/ads/create"
                className="bg-red-600 text-white px-8 py-3 rounded hover:bg-red-700 inline-block"
              >
                نشر إعلان أول
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ads.map((ad) => (
                <div key={ad._id} className="card">
                  <h3 className="text-xl font-bold mb-2">{ad.title}</h3>
                  <p className="text-gray-600 mb-2 line-clamp-2">{ad.description}</p>
                  <p className="text-sm text-gray-500 mb-4">
                    {new Date(ad.createdAt).toLocaleDateString('ar-AE')}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    {ad.isApproved ? (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        موافق عليه
                      </span>
                    ) : (
                      <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                        قيد المراجعة
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/ads/${ad._id}/edit`}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                      <FaEdit /> تعديل
                    </Link>
                    <button
                      onClick={() => handleDeleteAd(ad._id)}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center justify-center gap-2"
                    >
                      <FaTrash /> حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
