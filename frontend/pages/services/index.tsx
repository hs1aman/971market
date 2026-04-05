// pages/services/index.tsx
import React from 'react';
import Link from 'next/link';
import { FaCode, FaBrain, FaMobileAlt, FaTools, FaHome } from 'react-icons/fa';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const services = [
  {
    id: 'web-development',
    title: 'تصميم وبرمجة مواقع',
    description: 'مواقع احترافية وسريعة وآمنة',
    icon: FaCode,
    shortDesc: 'تصميم مواقع عصرية وتطبيقات ويب احترافية',
  },
  {
    id: 'ai-services',
    title: 'خدمات الذكاء الاصطناعي',
    description: 'حلول ذكية بتقنيات متقدمة',
    icon: FaBrain,
    shortDesc: 'استشارات وحلول ذكاء اصطناعي مخصصة',
  },
  {
    id: 'android-development',
    title: 'تطوير تطبيقات أندرويد',
    description: 'تطبيقات سهلة وآمنة',
    icon: FaMobileAlt,
    shortDesc: 'تطبيقات أندرويد عالية الأداء والجودة',
  },
  {
    id: 'device-repair',
    title: 'صيانة الأجهزة',
    description: 'إصلاح سريع واحترافي',
    icon: FaTools,
    shortDesc: 'صيانة هاردوير وسوفتوير احترافية',
  },
  {
    id: 'home-services',
    title: 'مساعد شخصي وخدمات منزلية',
    description: 'خدمات متنوعة للمنزل',
    icon: FaHome,
    shortDesc: 'خدمات منزلية وشخصية موثوقة',
  },
];

const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971501234567';
const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '971501234567';

export default function ServicesPage() {
  const handleCall = () => {
    window.location.href = `tel:${SUPPORT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_PHONE}`, '_blank');
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-red-600">
            971 Market
          </Link>
          <div className="flex gap-4">
            <Link href="/ads" className="text-gray-700 hover:text-red-600">
              الإعلانات
            </Link>
            <button
              onClick={handleCall}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2"
            >
              <FaPhone /> اتصل
            </button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">خدماتنا المتميزة</h2>
          <p className="text-xl mb-8">نقدم حلولاً احترافية ومتكاملة لجميع احتياجاتك</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.id} href={`/services/${service.id}`}>
                  <div className="card text-center cursor-pointer">
                    <Icon className="text-5xl text-red-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.shortDesc}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleCall();
                        }}
                        className="flex-1 btn-primary flex items-center justify-center gap-2"
                      >
                        <FaPhone /> اتصل
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleWhatsApp();
                        }}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center justify-center gap-2"
                      >
                        <FaWhatsapp /> واتس
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">هل تحتاج إلى خدماتنا؟</h3>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleCall}
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 flex items-center gap-2"
            >
              <FaPhone /> اتصل بنا
            </button>
            <button
              onClick={handleWhatsApp}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 flex items-center gap-2"
            >
              <FaWhatsapp /> واتس
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">&copy; 2024 971 Market. جميع الحقوق محفوظة</p>
          <div className="flex justify-center gap-8">
            <div>
              <p className="font-bold mb-2">اتصل بنا</p>
              <a href={`tel:${SUPPORT_PHONE}`} className="hover:text-red-600">
                {SUPPORT_PHONE}
              </a>
            </div>
            <div>
              <p className="font-bold mb-2">تابعنا</p>
              <div className="flex gap-4">
                <FaWhatsapp size={24} className="cursor-pointer hover:text-green-400" />
                <FaPhone size={24} className="cursor-pointer hover:text-red-600" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
