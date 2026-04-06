// pages/privacy.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { FaShieldAlt, FaLock, FaEye, FaPhone } from 'react-icons/fa';

const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971543116851';

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>سياسة الخصوصية - 971 Market</title>
        <meta
          name="description"
          content="سياسة الخصوصية الخاصة بـ 971 Market. نحرص على حماية خصوصية بيانات المستخدمين والامتثال للقوانين."
        />
        <meta name="keywords" content="سياسة الخصوصية، حماية البيانات، 971 Market" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="سياسة الخصوصية - 971 Market" />
        <link rel="canonical" href="https://971market.com/privacy" />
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
              <Link href="/features" className="text-gray-700 hover:text-red-600">
                المميزات
              </Link>
              <Link href="/codes" className="text-gray-700 hover:text-red-600 font-bold text-red-600">
                🏆 الأكواس
              </Link>
              <Link href="/privacy" className="text-red-600 font-bold">
                السياسة
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">سياسة الخصوصية</h1>
            <p className="text-xl">حماية خصوصيتك مسؤوليتنا</p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Intro */}
            <div className="card mb-8 border-l-4 border-red-600">
              <FaShieldAlt className="text-4xl text-red-600 mb-4" />
              <p className="text-lg text-gray-700">
                في 971 Market نولي أهمية كبيرة لخصوصية بيانات المستخدمين، ونسعى لحماية المعلومات
                التي يتم جمعها أثناء استخدام المنصة.
              </p>
            </div>

            {/* Section 1 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6 flex items-center gap-2">
                <FaEye /> المعلومات التي نقوم بجمعها
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-100 p-4 rounded">
                  <p className="text-gray-700">قد نقوم بجمع المعلومات التالية:</p>
                  <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
                    <li>رقم الهاتف المستخدم في التسجيل</li>
                    <li>المعلومات التي يتم إدخالها عند نشر الإعلانات (مثل العنوان، الوصف، الصور)</li>
                    <li>بيانات الاستخدام (مثل النشاط داخل الموقع)</li>
                    <li>عنوان IP ونوع الجهاز لتحسين الأمان</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6">كيفية استخدام المعلومات</h2>
              <div className="card">
                <p className="text-gray-700 mb-4">نستخدم المعلومات التي يتم جمعها من أجل:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">إنشاء وإدارة حساب المستخدم</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">عرض الإعلانات بشكل صحيح</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">تحسين تجربة المستخدم</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">التواصل مع المستخدم عند الحاجة</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">منع الاستخدام غير المصرح به أو الاحتيال</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6 flex items-center gap-2">
                <FaLock /> حماية المعلومات
              </h2>
              <div className="card">
                <p className="text-gray-700 mb-4">
                  نلتزم باتخاذ إجراءات أمنية مناسبة لحماية بيانات المستخدمين من:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• الوصول غير المصرح به</li>
                  <li>• التعديل أو الإفصاح أو الإتلاف غير القانوني</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6">مشاركة المعلومات</h2>
              <div className="card space-y-4">
                <p className="text-gray-700">
                  <strong>لا نقوم ببيع أو تأجير بيانات المستخدمين لأي طرف ثالث.</strong>
                </p>
                <p className="text-gray-700">
                  قد يتم مشاركة بعض المعلومات فقط في الحالات التالية:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• الالتزام بالقوانين والجهات الرسمية</li>
                  <li>• حماية حقوق المنصة أو المستخدمين</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6">ملفات تعريف الارتباط (Cookies)</h2>
              <div className="card">
                <p className="text-gray-700">
                  قد يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربة التصفح وتذكر تفضيلات المستخدم.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6">حقوق المستخدم</h2>
              <div className="card">
                <p className="text-gray-700 mb-4">يحق للمستخدم:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">طلب حذف حسابه</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">تعديل بياناته</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold mt-1">✓</span>
                    <span className="text-gray-700">طلب معلومات عن بياناته المخزنة</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-red-600 mb-6">التعديلات على السياسة</h2>
              <div className="card">
                <p className="text-gray-700">
                  نحتفظ بالحق في تعديل سياسة الخصوصية في أي وقت، وسيتم نشر التحديثات على هذه الصفحة.
                </p>
              </div>
            </section>

            {/* Contact CTA */}
            <section className="bg-red-600 text-white rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">أسئلة حول خصوصيتك؟</h3>
              <p className="text-lg mb-6">تواصل معنا في أي وقت</p>
              <a
                href={`tel:${SUPPORT_PHONE}`}
                className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                <FaPhone /> اتصل بنا
              </a>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2024 971 Market. جميع الحقوق محفوظة.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
