// pages/ads/index.tsx
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import apiClient from '../../lib/api';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';

interface Ad {
  _id: string;
  title: string;
  description: string;
  price?: number;
  priceOnRequest: boolean;
  location: string;
  phone: string;
  images: string[];
  contactMethod: 'call' | 'whatsapp' | 'both';
}

export default function AdsPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAds();
  }, [page]);

  const fetchAds = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/ads?page=${page}&limit=20`);
      setAds(response.data.ads);
    } catch (error) {
      toast.error('خطأ في تحميل الإعلانات');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleaned}`, '_blank');
  };

  if (loading && ads.length === 0) {
    return <div className="text-center py-8">جارٍ التحميل...</div>;
  }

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
        <h2 className="text-3xl font-bold mb-8">الإعلانات المبوبة</h2>

        {ads.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-lg text-gray-600">لا توجد إعلانات حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ads.map((ad) => (
              <Link key={ad._id} href={`/ads/${ad._id}`}>
                <div className="card cursor-pointer">
                  {ad.images && ad.images.length > 0 && (
                    <img
                      src={ad.images[0]}
                      alt={ad.title}
                      className="w-full h-40 object-cover rounded mb-4"
                    />
                  )}
                  <h3 className="text-xl font-bold mb-2 line-clamp-2">{ad.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{ad.description}</p>
                  <p className="text-lg font-bold text-red-600 mb-2">
                    {ad.priceOnRequest ? 'السعر عند التواصل' : `${ad.price} درهم`}
                  </p>
                  <p className="text-sm text-gray-500 mb-4">{ad.location}</p>
                  <div className="flex gap-2">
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
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
