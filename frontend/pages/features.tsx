// pages/features.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaLightbulb,
  FaRocket,
  FaLock,
  FaPhone,
  FaShoppingCart,
  FaMobile,
  FaSearch,
  FaGlobeAmericas,
  FaExpandAlt,
} from 'react-icons/fa';

const features = [
  {
    icon: FaLightbulb,
    title: 'تسجيل سريع برقم الهاتف',
    description: 'لا حاجة لإنشاء حساب معقد - دخول مباشر باستخدام رقم الهاتف فقط',
  },
  {
    icon: FaShoppingCart,
    title: 'نشر الإعلانات بسهولة',
    description: 'إضافة إعلان في خطوات بسيطة مع إمكانية رفع حتى 4 صور',
  },
  {
    icon: FaPhone,
    title: 'تواصل مباشر',
    description: 'زر اتصال وواتساب بضغطة واحدة لسهولة التواصل',
  },
  {
    icon: FaRocket,
    title: 'قسم خدمات احترافي',
    description: 'خدمات متنوعة في مكان واحد مع صفحات منفصلة لكل خدمة',
  },
  {
    icon: FaExpandAlt,
    title: 'نظام ذكي للأكواس',
    description: 'أكواد خاصة لزيادة صلاحيات النشر والإعلانات غير المحدودة',
  },
  {
    icon: FaLock,
    title: 'حماية وأمان',
    description: 'ربط الحساب بالجهاز ومنع الحسابات الوهمية والمراقبة الذكية',
  },
  {
    icon: FaMobile,
    title: 'تصميم متجاوب',
    description: 'يعمل بشكل ممتاز على الجوال والكمبيوتر بسهولة وسرعة',
  },
  {
    icon: FaSearch,
    title: 'سهولة البحث والتصفح',
    description: 'تصنيفات منظمة ووصول سريع للإعلانات والخدمات',
  },
  {
    icon: FaGlobeAmericas,
    title: 'منصة موجهة للإمارات',
    description: 'دعم أرقام الإمارات وتركيز على السوق المحلي',
  },
  {
    icon: FaExpandAlt,
    title: 'قابلية التوسع',
    description: 'إمكانية إضافة مميزات جديدة بسهولة وهيكل منظم وقابل للنمو',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Head>
        <title>مميزات 971 Market - أفضل منصة إعلانات في الإمارات</title>
        <meta
          name="description"
          content="اكتشف مميزات 971 Market - منصة الإعلانات الأولى في الإمارات مع تسجيل سريع وآمن وسهل الاستخدام."
        />
        <meta
          name="keywords"
          content="مميزات 971 Market, منصة إعلانات, خدمات دبي, أفضل موقع إعلانات"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="مميزات 971 Market" />
        <meta property="og:description" content="10 مميزات رائعة تجعل 971 Market الخيار الأول" />
        <link rel="canonical" href="https://971market.com/features" />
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
              <Link href="/features" className="text-red-600 font-bold">
                المميزات
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-red-600">
                اتصل بنا
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">مميزات 971 Market</h1>
            <p className="text-xl">أفضل منصة إعلانات وخدمات في الإمارات</p>
          </div>
        </section>

        {/* Intro */}
        <section className="container mx-auto px-4 py-12">
          <div className="card text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">لماذا 971 Market؟</h2>
            <p className="text-lg text-gray-700">
              تم تصميم 971 Market بعناية لتوفير أفضل تجربة ممكنة للمستخدمين، من البائعين والمشترين إلى
              مقدمي الخدمات. نركز على السهولة والأمان والسرعة في كل جانب من جوانب المنصة.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-center mb-12">10 مميزات رائعة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card">
                  <div className="flex items-start gap-4">
                    <Icon className="text-4xl text-red-600 flex-shrink-0 mt-2" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-gray-800">
                        {index + 1}. {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comparison Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">لماذا نختارنا؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-red-600 mb-4">⚡</div>
                <h3 className="text-2xl font-bold mb-3">السرعة</h3>
                <p className="text-gray-600">تحميل سريع وتجربة سلسة بدون تأخير</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-red-600 mb-4">🔒</div>
                <h3 className="text-2xl font-bold mb-3">الأمان</h3>
                <p className="text-gray-600">بيانات محمية وحساب آمن مع تقنيات حديثة</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-red-600 mb-4">📱</div>
                <h3 className="text-2xl font-bold mb-3">سهل الاستخدام</h3>
                <p className="text-gray-600">واجهة بسيطة وسهلة للجميع</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">أرقام تتحدث</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold mb-2">+1000</div>
                <p className="text-lg">إعلان نشط</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">+500</div>
                <p className="text-lg">مستخدم</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">5</div>
                <p className="text-lg">خدمات احترافية</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">24/7</div>
                <p className="text-lg">دعم متاح</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">😍 قصص النجاح الحقيقية</h2>
            <p className="text-center text-gray-600 mb-12">آلاف المستخدمين غيّروا حياتهم المهنية باستخدام 971 Market</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">م</div>
                  <div>
                    <h4 className="font-bold">محمد الحمادي</h4>
                    <p className="text-xs text-gray-500">دبي - بائع سيارات</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 italic">&quot;بعت 5 سيارات في أسبوع واحد بفضل المنصة!&quot;</p>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">ف</div>
                  <div>
                    <h4 className="font-bold">فاطمة الشامسي</h4>
                    <p className="text-xs text-gray-500">أبوظبي - خدمات تنظيف</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 italic">&quot;دخلت لي 15 طلب في يوم واحد!&quot;</p>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">أ</div>
                  <div>
                    <h4 className="font-bold">أحمد العتيبة</h4>
                    <p className="text-xs text-gray-500">الشارقة - تاجر ملابس</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 italic">&quot;المبيعات تضاعفت بشكل غير متوقع!&quot;</p>
              </div>
            </div>
            <div className="text-center mt-12">
              <Link href="/codes" className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 inline-flex items-center gap-2">
                🏆 اقرأ 6 قصص نجاح أخرى
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="card bg-gradient-to-r from-red-600 to-red-700 text-white">
            <div className="text-center py-8">
              <h2 className="text-3xl font-bold mb-6">
                هل أنت مستعد للانضمام إلينا؟
              </h2>
              <p className="text-xl mb-8">ابدأ بنشر إعلانك أو عرض خدمتك بكل سهولة</p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link
                  href="/ads/create"
                  className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-center"
                >
                  نشر إعلان الآن
                </Link>
                <Link
                  href="/codes"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition text-center"
                >
                  🏆 احصل على كود
                </Link>
                <Link
                  href="/login"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition text-center"
                >
                  تسجيل دخول
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">المنصة</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/">الرئيسية</Link></li>
                  <li><Link href="/features">المميزات</Link></li>
                  <li><Link href="/ads">الإعلانات</Link></li>
                  <li><Link href="/codes" className="font-bold text-yellow-400">🏆 الأكواس</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">المعلومات</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/about">من نحن</Link></li>
                  <li><Link href="/contact">اتصل بنا</Link></li>
                  <li><Link href="/privacy">السياسة</Link></li>
                  <li><Link href="/terms">الشروط</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">اتبعنا</h3>
                <p className="text-gray-400">تابع 971 Market على وسائل التواصل الاجتماعي</p>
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
