// pages/about.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';

const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971501234567';
const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '971501234567';

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>من نحن - 971 Market | منصة الإعلانات والخدمات في الإمارات</title>
        <meta
          name="description"
          content="تعرف على 971 Market - منصة متكاملة للإعلانات والخدمات في دولة الإمارات. نسهل عملية البيع والشراء والتواصل بين المستخدمين بطريقة آمنة وسريعة."
        />
        <meta name="keywords" content="971 Market, منصة إعلانات الإمارات, خدمات دبي, بيع وشراء, إعلانات مبوبة" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="من نحن - 971 Market" />
        <meta property="og:description" content="منصة الإعلانات والخدمات الأولى في الإمارات" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://971market.com/about" />
      </Head>

      <div dir="rtl" className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="sticky top-0 bg-white shadow-md z-50">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <img src="/favicon.svg" alt="Logo" className="w-8 h-8" />
              <h1 className="text-xl font-bold text-red-600">971 Market</h1>
            </Link>
            <div className="flex gap-6">
              <Link href="/ads" className="text-gray-700 hover:text-red-600 transition">
                الإعلانات
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-red-600 transition">
                الخدمات
              </Link>
              <Link href="/about" className="text-red-600 font-bold">
                من نحن
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-red-600 transition">
                اتصل بنا
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">من نحن؟</h1>
            <p className="text-xl">منصة متكاملة للإعلانات والخدمات في دولة الإمارات</p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-4 py-16">
          {/* About Section 1 */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-red-600">مرحباً بك في 971 Market</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  منصة متكاملة للإعلانات والخدمات تهدف إلى تسهيل عملية البيع والشراء والتواصل بين
                  المستخدمين في مكان واحد بطريقة بسيطة وسريعة وآمنة.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  نوفر بيئة رقمية حديثة تُمكّن الأفراد وأصحاب الأعمال من نشر إعلاناتهم بسهولة، سواء
                  كانت منتجات أو خدمات، مع إمكانية التواصل المباشر عبر الاتصال أو واتساب بدون
                  تعقيد.
                </p>
              </div>
              <div className="bg-red-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-red-600 mb-6">رسالتنا</h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span>تسهيل عملية البيع والشراء للجميع</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span>توفير منصة آمنة وموثوقة</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span>ربط مباشر بين البائع والمشتري</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span>تقديم تجربة مستخدم ممتازة</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Focus Areas */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">ما نركز عليه</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card">
                <h3 className="text-xl font-bold text-red-600 mb-4">سهولة الاستخدام</h3>
                <p className="text-gray-600">منصة بسيطة وسهلة تناسب جميع المستخدمين</p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-red-600 mb-4">السرعة</h3>
                <p className="text-gray-600">وصول سريع للإعلانات والخدمات بكفاءة عالية</p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-red-600 mb-4">الأمان</h3>
                <p className="text-gray-600">حماية البيانات وضمان أمان المعاملات</p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-red-600 mb-4">الموثوقية</h3>
                <p className="text-gray-600">منصة موثوقة تعتمد على نظام احترافي</p>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">الخدمات التي نقدمها</h2>
            <p className="text-lg text-gray-700 mb-8">
              نوفر قسماً مخصصاً للخدمات يشمل مجالات متعددة:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">تصميم وبرمجة المواقع</h3>
                <p className="text-gray-600">خدمات احترافية لتطوير مواقع ويب حديثة وفعالة</p>
              </div>
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">الذكاء الاصطناعي</h3>
                <p className="text-gray-600">حلول ذكية باستخدام أحدث تقنيات الـ AI</p>
              </div>
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">تطوير الأندرويد</h3>
                <p className="text-gray-600">تطبيقات أندرويد احترافية وعالية الأداء</p>
              </div>
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">صيانة الأجهزة</h3>
                <p className="text-gray-600">إصلاح هاردوير وسوفتوير من قبل متخصصين</p>
              </div>
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">الخدمات المنزلية</h3>
                <p className="text-gray-600">مساعدة شخصية وخدمات منزلية موثوقة</p>
              </div>
              <div className="border-r-4 border-red-600 pr-4">
                <h3 className="text-xl font-bold text-red-600 mb-3">المزيد</h3>
                <p className="text-gray-600">خدمات إضافية متنوعة حسب احتياجاتك</p>
              </div>
            </div>
          </section>

          {/* Vision Section */}
          <section className="bg-red-50 p-8 rounded-lg mb-16">
            <h2 className="text-3xl font-bold mb-6 text-red-600">رؤيتنا المستقبلية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">الهدف الأساسي</h3>
                <p className="text-gray-700 leading-relaxed">
                  بناء منصة موثوقة تساعد المستخدمين على عرض خدماتهم ومنتجاتهم بطريقة احترافية، مع
                  الحفاظ على البساطة والوضوح في كل خطوة.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">التطوير المستمر</h3>
                <p className="text-gray-700 leading-relaxed">
                  نعمل باستمرار على تطوير المنصة وتحسينها لتقديم أفضل تجربة ممكنة لجميع المستخدمين
                  داخل دولة الإمارات وخارجها.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-red-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-6">هل تريد الانضمام إلينا؟</h2>
            <p className="text-lg mb-8">ابدأ بنشر إعلانك أو عرض خدمتك على 971 Market الآن</p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/ads/create"
                className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                نشر إعلان
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
              >
                تواصل معنا
              </Link>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">عن 971 Market</h3>
                <p className="text-gray-400">منصة الإعلانات والخدمات الأولى في الإمارات</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">الروابط</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/about" className="hover:text-white">من نحن</Link></li>
                  <li><Link href="/contact" className="hover:text-white">اتصل بنا</Link></li>
                  <li><Link href="/privacy" className="hover:text-white">السياسة</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">التواصل</h3>
                <p className="text-gray-400 mb-2">📱 {SUPPORT_PHONE}</p>
                <p className="text-gray-400">💬 واتساب: {WHATSAPP_PHONE}</p>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
              <p>&copy; 2024 971 Market. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
