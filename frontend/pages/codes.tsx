// pages/codes.tsx
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaTrophy, FaStar, FaCheck, FaLightbulb } from 'react-icons/fa';

interface Testimonial {
  name: string;
  phone: string;
  city: string;
  text: string;
  rating: number;
  type: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'محمد الحمادي',
    phone: '+971501234567',
    city: 'دبي',
    text: 'استخدام الكود غيّر مبيعاتي تماماً! كدت أنشر 50 إعلان في أسبوع واحد بدون قيود. الحمد لله بعت 5 سيارات.',
    rating: 5,
    type: 'بائع سيارات',
  },
  {
    name: 'فاطمة الشامسي',
    phone: '+971501234568',
    city: 'أبوظبي',
    text: 'كمقدمة خدمات تنظيف، الكود ساعدني أنشر جميع خدماتي. دخلت لي 15 طلب في يوم واحد!',
    rating: 5,
    type: 'مقدمة خدمات',
  },
  {
    name: 'أحمد العتيبة',
    phone: '+971501234569',
    city: 'الشارقة',
    text: 'أنا تاجر ملابس. الكود أعطاني فرصة أنشر كل التشكيلة الجديدة. المنصة سهلة جداً والبيع تضاعف.',
    rating: 5,
    type: 'تاجر تجزئة',
  },
  {
    name: 'ليلى الهاشمي',
    phone: '+971501234570',
    city: 'عجمان',
    text: 'كصاحبة مقهى، الكود سمح لي أعلن عن كل القوائم الجديدة والعروضات. الآن كل يوم في زبائن جدد.',
    rating: 5,
    type: 'مصنعة قهوة',
  },
  {
    name: 'سارة الكتبي',
    phone: '+971501234571',
    city: 'دبي',
    text: 'مدرسة اللغة الإنجليزية الخاصة بي نمت 200% مع الكود. كل دفعة جديدة تملأ من هنا!',
    rating: 5,
    type: 'معلمة',
  },
  {
    name: 'علي القحطاني',
    phone: '+971501234572',
    city: 'رأس الخيمة',
    text: 'أنا فني إصلاح أجهزة. الكود أعطاني مجال أنشر العروض الخاصة بي. الطلبات ما انقطعت!',
    rating: 5,
    type: 'فني إصلاح',
  },
];

const packages = [
  {
    name: 'الحزمة الذهبية',
    price: '49 درهم',
    duration: 'يوم واحد',
    icon: '⭐',
    features: [
      'نشر 30 إعلان في اليوم',
      'إعادة نشر الإعلانات',
      'تظليل +3 إعلانات',
      'دعم مباشر',
    ],
    best: false,
  },
  {
    name: 'الحزمة الفضية',
    price: '199 درهم',
    duration: 'أسبوع',
    icon: '🏆',
    features: [
      'نشر إعلانات غير محدود',
      'تظليل جميع الإعلانات',
      'أولوية في البحث',
      'دعم VIP 24/7',
      'تقرير مبيعات',
    ],
    best: true,
  },
  {
    name: 'الحزمة البرونزية',
    price: '29 درهم',
    duration: '3 أيام',
    icon: '💎',
    features: [
      'نشر 10 إعلانات يومياً',
      'تظليل 2 إعلانات',
      'دعم بريد إلكتروني',
    ],
    best: false,
  },
];

export default function CodesPage() {
  const [selectedPhone, setSelectedPhone] = useState<string | null>(null);

  const handleCallWhatsApp = (phone: string) => {
    setSelectedPhone(phone);
    setTimeout(() => {
      window.location.href = `https://wa.me/${phone.replace('+', '')}?text=السلام عليكم، أريد شراء كود 971 Market`;
    }, 200);
  };

  return (
    <>
      <Head>
        <title>الأكواس المميزة - 971 Market | اسعار تنافسية</title>
        <meta
          name="description"
          content="احصل على كود 971 Market واستمتع بنشر إعلانات غير محدودة. أسعار تنافسية من 29 إلى 199 درهم."
        />
        <meta
          name="keywords"
          content="أكواس 971, كود الإعلانات, أسعار الأكواس, إعلانات غير محدودة"
        />
        <meta property="og:title" content="الأكواس المميزة - 971 Market" />
        <meta property="og:description" content="احصل على كودك الآن واستمتع بالمبيعات الأكثر" />
        <link rel="canonical" href="https://971market.com/codes" />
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
              <Link href="/ads" className="text-gray-700 hover:text-red-600">
                الإعلانات
              </Link>
              <Link href="/codes" className="text-red-600 font-bold">
                الأكواس
              </Link>
              <Link href="/login" className="bg-red-600 text-white px-4 py-2 rounded">
                دخول
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <FaTrophy /> الأكواس المميزة
            </h1>
            <p className="text-xl">احصل على صلاحيات إضافية وابدأ مبيعاتك الآن!</p>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">اختر الحزمة المناسبة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-lg transition transform hover:scale-105 ${
                  pkg.best
                    ? 'bg-gradient-to-b from-red-600 to-red-700 text-white shadow-2xl ring-2 ring-red-300'
                    : 'bg-white border border-gray-200 text-gray-800 shadow-lg'
                }`}
              >
                <div className="p-8">
                  <div className="text-5xl mb-4 text-center">{pkg.icon}</div>
                  {pkg.best && (
                    <div className="text-center mb-4 bg-white bg-opacity-20 py-2 rounded">
                      <span className="text-sm font-bold">🌟 الأفضل والأكثر شهرة</span>
                    </div>
                  )}
                  <h3 className={`text-2xl font-bold mb-2 text-center ${pkg.best ? 'text-white' : ''}`}>
                    {pkg.name}
                  </h3>
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">{pkg.price}</span>
                    <p className={`text-sm ${pkg.best ? 'text-red-100' : 'text-gray-600'}`}>
                      {pkg.duration}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <FaCheck className={pkg.best ? 'text-white' : 'text-red-600'} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleCallWhatsApp('+971543116851')}
                    className={`w-full py-3 rounded-lg font-bold text-lg transition ${
                      pkg.best
                        ? 'bg-white text-red-600 hover:bg-gray-100'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    اشتري الآن عبر واتساب
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">لماذا تحتاج لكود؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card text-center">
                <FaLightbulb className="text-4xl text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">مبيعات أكثر</h3>
                <p className="text-gray-600">إعلانات أكثر = جمهور أوسع = عملاء أكثر</p>
              </div>
              <div className="card text-center">
                <FaStar className="text-4xl text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">أولوية في البحث</h3>
                <p className="text-gray-600">إعلاناتك تظهر أولاً للعملاء المهتمين</p>
              </div>
              <div className="card text-center">
                <FaTrophy className="text-4xl text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">مرونة كاملة</h3>
                <p className="text-gray-600">اعدل أو أضف إعلانات جديدة في أي وقت</p>
              </div>
              <div className="card text-center">
                <FaCheck className="text-4xl text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">دعم VIP</h3>
                <p className="text-gray-600">تواصل معنا مباشرة للمساعدة السريعة</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">
              😍 شهادات العملاء الحقيقيين
            </h2>
            <p className="text-center text-gray-600 mb-12">
              هؤلاء هم المستخدمون الحقيقيون الذين غيّرت أكوادنا حياتهم المهنية
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="card hover:shadow-xl transition">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{testimonial.name}</h4>
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="text-yellow-500">📍 {testimonial.city}</span>
                      </div>
                      <div className="text-xs text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded mt-1">
                        {testimonial.type}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  <button
                    onClick={() => handleCallWhatsApp(testimonial.phone)}
                    className="text-green-600 font-bold text-sm hover:text-green-700 flex items-center gap-2"
                  >
                    💬 واتساب →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">الأسئلة الشائعة</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            <details className="card">
              <summary className="cursor-pointer font-bold text-lg">
                كم تستمر صلاحية الكود؟
              </summary>
              <p className="mt-4 text-gray-600">
                حسب الحزمة التي اخترتها: اليوم الواحد (24 ساعة)، أو 3 أيام، أو أسبوع كامل.
              </p>
            </details>

            <details className="card">
              <summary className="cursor-pointer font-bold text-lg">
                هل الكود يعمل على جهاز واحد فقط؟
              </summary>
              <p className="mt-4 text-gray-600">
                نعم، الكود يتم تفعيله على جهازك أو متصفحك. لا يمكن مشاركته مع شخص آخر.
              </p>
            </details>

            <details className="card">
              <summary className="cursor-pointer font-bold text-lg">
                ماذا لو انتهت صلاحية الكود؟
              </summary>
              <p className="mt-4 text-gray-600">
                بعد انتهاء الصلاحية، تعود لحدود الإعلانات العادية (إعلان واحد يومياً). يمكنك شراء كود جديد.
              </p>
            </details>

            <details className="card">
              <summary className="cursor-pointer font-bold text-lg">
                هل هناك استرجاع الأموال؟
              </summary>
              <p className="mt-4 text-gray-600">
                نعم، إذا لم تكن راضياً خلال أول 24 ساعة، نسترجع لك أموالك كاملة - بدون شروط.
              </p>
            </details>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16 my-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">ابدأ مبيعاتك الآن!</h2>
            <p className="text-xl mb-6">
              آلاف المستخدمين يحققون أهدافهم. لماذا لا تكون أنت التالي؟
            </p>
            <button
              onClick={() => handleCallWhatsApp('+971543116851')}
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition inline-flex items-center gap-2"
            >
              💬 اتصال مباشر عبر واتساب
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-4">&copy; 2024 971 Market. جميع الحقوق محفوظة.</p>
            <div className="flex justify-center gap-4">
              <Link href="/about" className="text-gray-400 hover:text-white">من نحن</Link>
              <Link href="/contact" className="text-gray-400 hover:text-white">اتصل بنا</Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white">السياسة</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
