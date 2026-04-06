// pages/terms.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { FaGavel, FaCheck } from 'react-icons/fa';

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>شروط الاستخدام - 971 Market</title>
        <meta
          name="description"
          content="شروط استخدام منصة 971 Market. تعرف على الشروط والأحكام الخاصة باستخدام الخدمات."
        />
        <meta name="keywords" content="شروط الاستخدام، 971 Market، اتفاقية" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="شروط الاستخدام - 971 Market" />
        <link rel="canonical" href="https://971market.com/terms" />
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
              <Link href="/terms" className="text-red-600 font-bold">
                الشروط
              </Link>
            </div>
          </div>
        </nav>

        {/* Header */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
              <FaGavel /> شروط الاستخدام
            </h1>
            <p className="text-xl">اتفاقية الاستخدام بين المنصة والمستخدمين</p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">✅ قبول الشروط</h2>
              <div className="card space-y-4">
                <p className="text-gray-700">
                  باستخدامك للموقع، فإنك تقر بأنك قرأت وفهمت ووافقت على هذه الشروط، وإذا لم توافق
                  عليها يجب عليك عدم استخدام المنصة.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">👤 استخدام المنصة</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يجب استخدام المنصة بطريقة قانونية فقط</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      يُمنع نشر أي محتوى مخالف للقوانين أو يحتوي على إساءة أو احتيال
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      المستخدم مسؤول بشكل كامل عن المحتوى الذي يقوم بنشره
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">📢 الإعلانات</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يجب أن تكون الإعلانات دقيقة وصحيحة</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يُمنع نشر إعلانات مضللة أو وهمية</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يسمح برفع حتى 4 صور لكل إعلان</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يجب إدخال رقم هاتف صحيح للتواصل</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">📱 التواصل</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      يتم التواصل بين المستخدمين مباشرة عبر الاتصال أو واتساب
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      المنصة لا تتحمل مسؤولية أي اتفاق يتم خارجها بين الأطراف
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">🔐 الحسابات</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يتم إنشاء الحساب باستخدام رقم الهاتف فقط</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      المستخدم مسؤول عن جميع الأنشطة التي تتم من خلال حسابه
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      في حالة الاشتباه في أي نشاط غير طبيعي، يحق لنا تعليق أو حذف الحساب
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">🎫 الأكواد</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      الأكواد تمنح صلاحيات إضافية (مثل نشر عدد غير محدود من الإعلانات)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      لا يجوز مشاركة الكود أو استخدامه على أكثر من جهاز
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">يحق للإدارة إلغاء أي كود في حال إساءة الاستخدام</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">🛑 الحظر والإيقاف</h2>
              <div className="card space-y-4">
                <p className="text-gray-700 mb-4">يحق لإدارة الموقع:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">حذف أي إعلان مخالف</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">إيقاف أي حساب يخالف الشروط</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">حظر المستخدمين عند إساءة الاستخدام</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">⚖️ التعديلات</h2>
              <div className="card space-y-4">
                <p className="text-gray-700">
                  نحتفظ بالحق في تعديل هذه الشروط في أي وقت دون إشعار مسبق، ويُعد استمرارك في
                  استخدام المنصة موافقة على التحديثات.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl font-bold text-red-600 mb-6">📌 المسؤولية</h2>
              <div className="card space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">المنصة تعمل كوسيط بين المستخدمين فقط</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">
                      لا تتحمل مسؤولية أي معاملات أو اتفاقات تتم بين المستخدمين
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">المستخدم يتحمل كامل المسؤولية عن تعاملاته</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* CTA */}
            <section className="bg-blue-600 text-white rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">هل توافق على شروط الاستخدام؟</h3>
              <p className="text-lg mb-6">
                باستخدام المنصة فأنت توافق على جميع الشروط والأحكام أعلاه
              </p>
              <Link
                href="/ads/create"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                ابدأ الآن
              </Link>
            </section>
          </div>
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
