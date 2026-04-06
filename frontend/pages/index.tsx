// pages/index.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaWhatsapp, FaBullhorn, FaServicestack } from 'react-icons/fa';
import { useLanguage } from '../lib/LanguageContext';

export default function Home() {
  const { language, setLanguage } = useLanguage();
  return (
    <div dir="rtl">
      {/* Logo Section */}
      <section className="bg-gradient-to-r from-slate-50 to-blue-50 py-12 border-b-2 border-red-600">
        <div className="container mx-auto px-4 flex items-center justify-center gap-6">
          <div className="w-24 h-24 flex items-center justify-center">
            <Image 
              src="/favicon.svg" 
              alt="971 Market Logo" 
              width={96}
              height={96}
              className="w-full h-full object-contain"
              title="شعار 971 Market - منصة الإعلانات الأولى في الإمارات"
            />
          </div>
          <div className="text-center">
            <h1 className="text-5xl font-black bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
              971 Market
            </h1>
            <p className="text-gray-600 mt-2 text-lg font-semibold">
              🚀 منصة الإعلانات والخدمات الأولى في الإمارات
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/favicon.svg" alt="Logo" width={32} height={32} />
            <h1 className="text-xl font-bold text-red-600">971 Market</h1>
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="text-gray-700 hover:text-red-600 text-sm">
              الرئيسية
            </Link>
            <Link href="/ads" className="text-gray-700 hover:text-red-600 text-sm">
              الإعلانات
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-red-600 text-sm">
              الخدمات
            </Link>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'ar' | 'en')}
              className="text-sm border rounded px-2 py-1"
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
            <Link href="/features" className="text-gray-700 hover:text-red-600 text-sm">
              المميزات
            </Link>
            <Link href="/codes" className="text-gray-700 hover:text-red-600 text-sm font-bold text-red-600">
              🏆 الأكواس
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-red-600 text-sm">
              من نحن
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-red-600 text-sm">
              اتصل بنا
            </Link>
            <Link href="/login" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">
              دخول
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">منصة الإعلانات المبوبة والخدمات</h2>
          <p className="text-xl mb-8">أسهل طريقة للوصول إلى العملاء والخدمات في الإمارات</p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/ads/create"
              className="bg-white text-red-600 px-6 py-3 rounded font-bold hover:bg-gray-100"
            >
              نشر إعلان
            </Link>
            <Link
              href="/ads"
              className="border-2 border-white text-white px-6 py-3 rounded font-bold hover:bg-red-700"
            >
              تصفح الإعلانات
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">المميزات</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <FaPhone className="text-4xl text-red-600 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">دخول سهل</h4>
              <p>دخول بسيط برقم الهاتف فقط بدون تسجيل تقليدي</p>
            </div>
            <div className="card text-center">
              <FaBullhorn className="text-4xl text-red-600 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">إعلانات مبوبة</h4>
              <p>نشر وإدارة الإعلانات بسهولة مع صور احترافية</p>
            </div>
            <div className="card text-center">
              <FaServicestack className="text-4xl text-red-600 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">خدمات متنوعة</h4>
              <p>خدمات احترافية من تطوير المواقع إلى الإصلاحات</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-4">😍 شهادات العملاء الحقيقيين</h3>
          <p className="text-center text-gray-600 mb-12">آلاف المستخدمين حققوا نجاحهم معنا</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">م</div>
                <div>
                  <h4 className="font-bold">محمد الحمادي</h4>
                  <p className="text-sm text-gray-500">دبي - بائع سيارات</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic">&quot;بعت 5 سيارات في أسبوع واحد بفضل المنصة!&quot;</p>
            </div>
            <div className="card hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">ف</div>
                <div>
                  <h4 className="font-bold">فاطمة الشامسي</h4>
                  <p className="text-sm text-gray-500">أبوظبي - خدمات تنظيف</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic">&quot;دخلت لي 15 طلب في يوم واحد بعد نشر إعلاني!&quot;</p>
            </div>
            <div className="card hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">أ</div>
                <div>
                  <h4 className="font-bold">أحمد العتيبة</h4>
                  <p className="text-sm text-gray-500">الشارقة - تاجر ملابس</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic">&quot;المنصة سهلة جداً والمبيعات تضاعفت بنسبة 100%!&quot;</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/codes" className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 inline-block">
              اقرأ المزيد من القصص ✨
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">هل تريد بيع منتجاتك أو تقديم خدماتك؟</h3>
          <p className="text-lg text-gray-600 mb-8">انضم إلى آلاف المستخدمين على 971 Market</p>
          <Link
            href="/ads/create"
            className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-red-700 inline-block"
          >
            ابدأ الآن
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">المنصة</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white">الرئيسية</Link></li>
                <li><Link href="/ads" className="hover:text-white">الإعلانات</Link></li>
                <li><Link href="/services" className="hover:text-white">الخدمات</Link></li>
                <li><Link href="/features" className="hover:text-white">المميزات</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">المعلومات</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">من نحن</Link></li>
                <li><Link href="/contact" className="hover:text-white">اتصل بنا</Link></li>
                <li><Link href="/codes" className="hover:text-white font-bold text-yellow-400">🏆 الأكواس</Link></li>
                <li><Link href="/privacy" className="hover:text-white">سياسة الخصوصية</Link></li>
                <li><Link href="/terms" className="hover:text-white">شروط الاستخدام</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">التواصل</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <FaPhone /> +971543116851
                </li>
                <li className="flex items-center gap-2">
                  <FaWhatsapp /> 971543116851
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">عن 971 Market</h3>
              <p className="text-gray-400">أفضل منصة إعلانات وخدمات موثوقة في الإمارات. نربط البائعين والمشترين بسهولة وأمان.</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 971 Market. جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
