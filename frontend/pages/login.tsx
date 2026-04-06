// pages/login.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import apiClient from '../lib/api';
import { DeviceFingerprint } from '../lib/deviceFingerprint';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phone.match(/^\+971\d{9}$/)) {
      toast.error('الرقم غير صحيح. يجب أن يكون: +971501234567');
      return;
    }

    setLoading(true);
    try {
      const fingerprint = await DeviceFingerprint.getFingerprint();

      const response = await apiClient.post('/auth/login', {
        phone,
        deviceFingerprint: fingerprint,
      });

      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('phone', response.data.user.phone);
        toast.success('تم تسجيل الدخول بنجاح');
        router.push('/ads');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'خطأ في تسجيل الدخول';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="card w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-red-600">971 Market</h2>
        <h3 className="text-2xl font-bold text-center mb-8">دخول</h3>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>رقم الهاتف (صيغة الإمارات)</label>
            <input
              type="tel"
              placeholder="+971501234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              disabled={loading}
            />
            <small className="text-gray-500 mt-1 block">مثال: +971501234567</small>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading ? 'جارٍ الدخول...' : 'دخول'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          سيتم إنشاء حسابك تلقائياً عند أول دخول
        </p>
      </div>
    </div>
  );
}
