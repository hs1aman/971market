// pages/ads/index.tsx
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import apiClient from '../../lib/api';
import { FaPhone, FaWhatsapp, FaHeart, FaShare } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Ad {
  _id: string;
  title: string;
  description: string;
  category?: string;
  price?: number;
  priceOnRequest: boolean;
  location: string;
  phone: string;
  images: string[];
  contactMethod: 'call' | 'whatsapp' | 'both';
  rating: number;
  ratingCount: number;
  userId?: string | { _id: string; isVerified?: boolean; phone?: string; isAdmin?: boolean };
  isFeatured?: boolean;
  isApproved?: boolean;
}

export default function AdsPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    sortBy: 'newest',
  });
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<{ id: string; isAdmin?: boolean } | null>(null);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleaned}`, '_blank');
  };

  const loadFavorites = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return;

      const response = await apiClient.get('/ads/favorites/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(response.data.favoriteAds.map((ad: Ad) => ad._id));
    } catch {
      // User not logged in or error
    }
  };

  const loadCurrentUser = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setCurrentUser(null);
        return;
      }

      const response = await apiClient.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCurrentUser(response.data);
    } catch {
      setCurrentUser(null);
    }
  };

  const handleDeleteAd = async (adId: string) => {
    if (!window.confirm('هل متأكد من حذف هذا الإعلان؟')) return;

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('يجب تسجيل الدخول أولاً');
        return;
      }

      await apiClient.delete(`/ads/${adId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAds(ads.filter(ad => ad._id !== adId));
      toast.success('تم حذف الإعلان بنجاح');
    } catch (error: unknown) {
      const err = error as { response?: { status?: number } };
      if (err.response?.status === 403) {
        toast.error('لا يمكنك حذف إعلانات الآخرين');
      } else if (err.response?.status === 404) {
        toast.error('الإعلان غير موجود');
      } else {
        toast.error('خطأ في حذف الإعلان');
      }
    }
  };

  const handleToggleFeatured = async (adId: string) => {
    try {
      const token = localStorage.getItem('authToken');
      await apiClient.post(`/ads/${adId}/toggle-featured`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Update local state
      setAds(ads.map(ad =>
        ad._id === adId
          ? { ...ad, isFeatured: !ad.isFeatured }
          : ad
      ));

      toast.success('تم تحديث حالة الإعلان المميز');
    } catch {
      toast.error('خطأ في تحديث حالة الإعلان');
    }
  };

  const handleApproveAd = async (adId: string) => {
    try {
      const token = localStorage.getItem('authToken');
      await apiClient.post(`/ads/${adId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Update local state
      setAds(ads.map(ad =>
        ad._id === adId
          ? { ...ad, isApproved: true }
          : ad
      ));

      toast.success('تم الموافقة على الإعلان');
    } catch {
      toast.error('خطأ في الموافقة على الإعلان');
    }
  };

  const toggleFavorite = async (adId: string) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('يجب تسجيل الدخول أولاً');
        return;
      }

      const isFavorite = favorites.includes(adId);
      const url = `/ads/${adId}/favorite`;
      const method = isFavorite ? 'delete' : 'post';

      await apiClient[method](url, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (isFavorite) {
        setFavorites(favorites.filter(id => id !== adId));
        toast.success('تم إزالة من المفضلة');
      } else {
        setFavorites([...favorites, adId]);
        toast.success('تم إضافة إلى المفضلة');
      }
    } catch {
      toast.error('خطأ في تحديث المفضلة');
    }
  };

  const shareAd = (ad: Ad) => {
    const url = `${window.location.origin}/ads/${ad._id}`;
    const text = `شاهد هذا الإعلان: ${ad.title} - ${url}`;

    if (navigator.share) {
      navigator.share({
        title: ad.title,
        text: text,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(text);
      toast.success('تم نسخ رابط الإعلان');
    }
  };

  const reportAd = async (adId: string) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('يجب تسجيل الدخول أولاً');
        return;
      }

      await apiClient.post(
        `/ads/${adId}/report`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('تم إرسال التبليغ. سيتم مراجعته قريباً');
    } catch {
      toast.error('فشل إرسال التبليغ');
    }
  };

  const getAdOwnerId = (ad: Ad) => {
    if (!ad.userId) return null;
    return typeof ad.userId === 'string' ? ad.userId : ad.userId._id;
  };

  const fetchAds = useCallback(async () => {
    try {
      const response = await apiClient.get('/ads', {
        params: {
          category: filters.category || undefined,
          location: filters.location || undefined,
          minPrice: filters.minPrice || undefined,
          maxPrice: filters.maxPrice || undefined,
          search: filters.search || undefined,
          sortBy: filters.sortBy || undefined,
        },
      });
      setAds(response.data.ads);
    } catch {
      toast.error('فشل في تحميل الإعلانات');
    }
  }, [filters]);

  useEffect(() => {
    fetchAds();
    loadFavorites();
    loadCurrentUser();
  }, [fetchAds]);

  // Reload current user when component mounts or when localStorage changes
  useEffect(() => {
    loadCurrentUser();

    // Listen for storage changes (login/logout from other tabs)
    const handleStorageChange = () => {
      loadCurrentUser();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-red-600">
            971 Market
          </Link>
          <Link href="/ads/create" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            نشر إعلان
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="card mb-8">
          <h3 className="text-xl font-bold mb-4">فلاتر البحث</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">بحث عن إعلان</label>
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="اكتب عنوان، وصف أو موقع"
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">ترتيب</label>
              <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="w-full p-2 border rounded"
              >
                <option value="newest">الأحدث أولاً</option>
                <option value="priceLow">السعر الأقل</option>
                <option value="priceHigh">السعر الأعلى</option>
                <option value="rating">الأعلى تقييماً</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">الفئة</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full p-2 border rounded"
              >
                <option value="">جميع الفئات</option>
                <option value="سيارات">سيارات</option>
                <option value="عقارات">عقارات</option>
                <option value="إلكترونيات">إلكترونيات</option>
                <option value="ملابس">ملابس</option>
                <option value="خدمات">خدمات</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">الموقع</label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="مثال: دبي"
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">السعر الأدنى</label>
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                placeholder="0"
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">السعر الأعلى</label>
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                placeholder="10000"
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8">الإعلانات المبوبة</h2>

        {ads.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-lg text-gray-600">لا توجد إعلانات حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ads.map((ad) => (
              <div key={ad._id} className={`card relative ${ad.isFeatured ? 'ring-2 ring-yellow-400 bg-yellow-50' : ''}`}>
                {/* Featured Badge */}
                {ad.isFeatured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold z-10">
                    مميز ⭐
                  </div>
                )}

                {/* Approval Status */}
                {!ad.isApproved && currentUser?.isAdmin && (
                  <div className="absolute top-2 left-2 bg-orange-400 text-white px-2 py-1 rounded text-xs font-bold z-10">
                    قيد المراجعة
                  </div>
                )}

                <Link href={`/ads/${ad._id}`}>
                  <div className="cursor-pointer">
                    {ad.images && ad.images.length > 0 && (
                      <Image
                        src={ad.images[0]}
                        alt={ad.title}
                        width={400}
                        height={160}
                        className="w-full h-40 object-cover rounded mb-4"
                      />
                    )}
                    <h3 className="text-xl font-bold mb-2 line-clamp-2">{ad.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{ad.description}</p>
                    <p className="text-lg font-bold text-red-600 mb-2">
                      {ad.priceOnRequest ? 'السعر عند التواصل' : `${ad.price} درهم`}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">{ad.location}</p>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-lg ${i < Math.floor(ad.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({ad.ratingCount})</span>
                      {typeof ad.userId !== 'string' && ad.userId?.isVerified && (
                        <span className="ml-2 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                          بائع موثوق
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(ad._id);
                        }}
                        className={`ml-auto p-2 rounded-full ${favorites.includes(ad._id) ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'}`}
                      >
                        <FaHeart size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          shareAd(ad);
                        }}
                        className="p-2 rounded-full text-gray-400 hover:text-blue-500"
                      >
                        <FaShare size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          reportAd(ad._id);
                        }}
                        className="p-2 rounded-full text-orange-600 hover:text-orange-800"
                      >
                        بلّغ
                      </button>
                    </div>
                  </div>
                </Link>

                {/* Admin Controls */}
                {currentUser?.isAdmin && (
                  <div className="flex gap-2 mb-4 pt-2 border-t border-gray-200">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleToggleFeatured(ad._id);
                      }}
                      className={`flex-1 px-3 py-2 rounded text-sm font-medium ${
                        ad.isFeatured
                          ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                          : 'bg-gray-500 text-white hover:bg-gray-600'
                      }`}
                    >
                      {ad.isFeatured ? 'إلغاء التثبيت' : 'تثبيت'}
                    </button>
                    {!ad.isApproved && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleApproveAd(ad._id);
                        }}
                        className="flex-1 bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 text-sm font-medium"
                      >
                        موافقة
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDeleteAd(ad._id);
                      }}
                      className="flex-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 text-sm font-medium"
                    >
                      حذف
                    </button>
                  </div>
                )}

                {/* Owner Controls - Only show for non-admin users who own the ad */}
                {!currentUser?.isAdmin && currentUser && currentUser.id && getAdOwnerId(ad) === currentUser.id && (
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <Link
                      href={`/ads/${ad._id}/edit`}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2 text-sm"
                    >
                      تعديل
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDeleteAd(ad._id);
                      }}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center justify-center gap-2 text-sm"
                    >
                      حذف
                    </button>
                  </div>
                )}

                {/* Contact Buttons */}
                <div className="flex gap-2 mt-2">
                  {(ad.contactMethod === 'call' || ad.contactMethod === 'both') && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleCall(ad.phone);
                      }}
                      className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm"
                    >
                      <FaPhone size={16} />
                      اتصال
                    </button>
                  )}
                  {(ad.contactMethod === 'whatsapp' || ad.contactMethod === 'both') && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleWhatsApp(ad.phone);
                      }}
                      className="flex-1 bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 flex items-center justify-center gap-2 text-sm"
                    >
                      <FaWhatsapp size={16} />
                      واتس
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
