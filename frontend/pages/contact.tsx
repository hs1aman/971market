// pages/contact.tsx
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaWhatsapp, FaEnvelope, FaClock } from 'react-icons/fa';
import toast from 'react-hot-toast';

const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971543116851';
const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '971543116851';
const EMAIL = 'hr.mohamed.new@gmail.com';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('تم استلام رسالتك بنجاح. شكراً لتواصلك معنا!');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCall = () => {
    window.location.href = `tel:${SUPPORT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_PHONE}`, '_blank');
  };

  return (
    <>
      <Head>
        <title>اتصل بنا - 971 Market | تواصل معنا مباشرة</title>
        <meta
          name="description"
          content="تواصل مع فريق 971 Market. نحن متاحون للرد على جميع استفساراتك عبر الهاتف والبريد الإلكتروني والواتساب."
        />
        <meta name="keywords" content="تواصل، اتصل بنا، 971 Market، دعم العملاء، خدمة العملاء" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="اتصل بنا - 971 Market" />
        <meta property="og:description" content="تواصل معنا بسهولة عبر أكثر من طريقة" />
        <link rel="canonical" href="https://971market.com/contact" />
      </Head>

      <div dir="rtl" className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="sticky top-0 bg-white shadow-md z-50">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/favicon.svg" alt="Logo" width={32} height={32} />
              <h1 className="text-xl font-bold text-red-600">971 Market</h1>
            </Link>
            <div className="flex gap-6">
              <Link href="/ads" className="text-gray-700 hover:text-red-600">
                الإعلانات
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-red-600">
                الخدمات
              </Link>
              <Link href="/features" className="text-gray-700 hover:text-red-600">
                المميزات
              </Link>
              <Link href="/codes" className="text-gray-700 hover:text-red-600 font-bold text-red-600">
                🏆 الأكواس
              </Link>
              <Link href="/contact" className="text-red-600 font-bold">
                اتصل بنا
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">اتصل بنا</h1>
            <p className="text-xl">نحن هنا لمساعدتك في أي وقت</p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8">طرق التواصل معنا</h2>

              {/* Phone */}
              <div className="card mb-6">
                <div className="flex items-start gap-4">
                  <FaPhone className="text-3xl text-red-600 mt-2" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">رقم الهاتف</h3>
                    <a
                      href={`tel:${SUPPORT_PHONE}`}
                      className="text-lg text-red-600 font-bold hover:text-red-700"
                    >
                      {SUPPORT_PHONE}
                    </a>
                    <p className="text-gray-600 mt-2">
                      اتصل بنا مباشرة للحصول على إجابة فورية
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="card mb-6">
                <div className="flex items-start gap-4">
                  <FaWhatsapp className="text-3xl text-green-500 mt-2" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">واتساب</h3>
                    <a
                      href={`https://wa.me/${WHATSAPP_PHONE}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-green-600 font-bold hover:text-green-700"
                    >
                      تواصل عبر واتساب
                    </a>
                    <p className="text-gray-600 mt-2">
                      التواصل المباشر عبر واتساب للرسائل والاستفسارات
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="card mb-6">
                <div className="flex items-start gap-4">
                  <FaEnvelope className="text-3xl text-blue-600 mt-2" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">البريد الإلكتروني</h3>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-lg text-blue-600 font-bold hover:text-blue-700"
                    >
                      {EMAIL}
                    </a>
                    <p className="text-gray-600 mt-2">
                      أرسل لنا رسالة عبر البريد الإلكتروني
                    </p>
                  </div>
                </div>
              </div>

              {/* Work Hours */}
              <div className="card">
                <div className="flex items-start gap-4">
                  <FaClock className="text-3xl text-orange-600 mt-2" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">أوقات العمل</h3>
                    <p className="text-gray-700 mb-2">
                      <strong>من السبت إلى الخميس</strong>
                    </p>
                    <p className="text-gray-700">
                      من الساعة <strong>10 صباحاً</strong> إلى <strong>4 مساءً</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">أرسل لنا رسالة</h2>
              <form onSubmit={handleSubmit} className="card">
                <div className="form-group">
                  <label>الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="أدخل اسمك الكامل"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+971501234567"
                  />
                </div>

                <div className="form-group">
                  <label>الرسالة</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="اكتب رسالتك هنا..."
                    rows={6}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary text-lg py-3"
                >
                  {loading ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Actions */}
          <section className="bg-red-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-6 text-center">تواصل معنا الآن</h2>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={handleCall}
                className="flex items-center justify-center gap-2 bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                <FaPhone /> اتصل مباشرة
              </button>
              <button
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition"
              >
                <FaWhatsapp /> واتساب
              </button>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                <FaEnvelope /> بريد إلكتروني
              </a>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-4">&copy; 2024 971 Market. جميع الحقوق محفوظة.</p>
            <div className="flex justify-center gap-8 flex-wrap">
              <Link href="/" className="hover:text-red-600">الرئيسية</Link>
              <Link href="/ads" className="hover:text-red-600">الإعلانات</Link>
              <Link href="/codes" className="hover:text-yellow-400 font-bold">🏆 الأكواس</Link>
              <Link href="/contact" className="hover:text-red-600">اتصل بنا</Link>
              <Link href="/privacy" className="hover:text-red-600">السياسة</Link>
              <Link href="/terms" className="hover:text-red-600">الشروط</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
