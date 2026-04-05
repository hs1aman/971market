// pages/ads/create.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import apiClient from '../../lib/api';
import toast from 'react-hot-toast';

export default function CreateAdPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    priceOnRequest: false,
    location: '',
    phone: '',
    contactMethod: 'both',
    images: [] as string[],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        router.push('/login');
        return;
      }

      await apiClient.post('/ads', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('تم نشر الإعلان بنجاح');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'خطأ في نشر الإعلان');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as any).checked : value,
    }));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl font-bold mb-8">نشر إعلان جديد</h2>

        <form onSubmit={handleSubmit} className="card">
          <div className="form-group">
            <label>عنوان الإعلان</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="مثال: آيفون 13 جديد"
              required
            />
          </div>

          <div className="form-group">
            <label>وصف الإعلان</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="اشرح تفاصيل منتجك أو خدمتك"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="priceOnRequest"
                checked={formData.priceOnRequest}
                onChange={handleInputChange}
                className="mr-2"
              />
              السعر عند التواصل
            </label>
          </div>

          {!formData.priceOnRequest && (
            <div className="form-group">
              <label>السعر (درهم)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0"
              />
            </div>
          )}

          <div className="form-group">
            <label>الموقع</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="مثال: دبي، مارينا"
              required
            />
          </div>

          <div className="form-group">
            <label>رقم الهاتف</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+971501234567"
              required
            />
          </div>

          <div className="form-group">
            <label>طريقة التواصل</label>
            <select
              name="contactMethod"
              value={formData.contactMethod}
              onChange={handleInputChange}
            >
              <option value="both">كل من الاتصال والواتس</option>
              <option value="call">الاتصال فقط</option>
              <option value="whatsapp">الواتس فقط</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="w-full btn-primary text-lg py-3">
            {loading ? 'جارٍ النشر...' : 'نشر الإعلان'}
          </button>
        </form>
      </div>
    </div>
  );
}
