// pages/services/[id].tsx
import React from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FaPhone, FaWhatsapp, FaArrowRight } from 'react-icons/fa';

interface ServiceDetail {
  title: string;
  description: string;
  features: string[];
  how: string[];
}

const serviceDetails: Record<string, ServiceDetail> = {
  'web-development': {
    title: 'تصميم وبرمجة مواقع',
    description: 'نقدم خدمات تصميم وبرمجة مواقع احترافية وحديثة',
    features: [
      'تصميم متجاوب يتناسب مع جميع الأجهزة',
      'سرعة تحميل عالية وأداء ممتاز',
      'أمان عالي وحماية البيانات',
      'تحسين محركات البحث SEO',
      'لوحة تحكم سهلة الاستخدام',
      'دعم فني مستمر',
    ],
    how: [
      'استشارة أولية لفهم احتياجاتك',
      'تصميم نماذج للموقع',
      'البرمجة والتطوير',
      'الاختبار والجودة',
      'النشر والإطلاق',
      'الدعم والصيانة',
    ],
  },
  'ai-services': {
    title: 'خدمات الذكاء الاصطناعي',
    description: 'حلول ذكية تستخدم أحدث تقنيات الذكاء الاصطناعي',
    features: [
      'أتمتة العمليات التجارية',
      'تحليل البيانات والتنبؤات',
      'روبوتات محادثة ذكية',
      'معالجة اللغة الطبيعية',
      'رؤية الكمبيوتر والتعرف على الصور',
      'استشارات تقنية متخصصة',
    ],
    how: [
      'تحليل احتياجات عملك',
      'اختيار الحل المناسب',
      'التطوير والتدريب',
      'الاختبار والتحسين',
      'التطبيق والدعم',
    ],
  },
  'android-development': {
    title: 'تطوير تطبيقات أندرويد',
    description: 'تطبيقات أندرويد احترافية وعالية الأداء',
    features: [
      'تطبيقات أصلية وسريعة',
      'واجهة مستخدم جميلة وسهلة',
      'توافق مع جميع أجهزة أندرويد',
      'أمان عالي للبيانات',
      'تحديثات منتظمة',
      'دعم فني شامل',
    ],
    how: [
      'فهم متطلبات التطبيق',
      'التصميم والتخطيط',
      'البرمجة والتطوير',
      'الاختبار الشامل',
      'النشر على Google Play',
      'الدعم والتحديثات',
    ],
  },
  'device-repair': {
    title: 'صيانة الأجهزة',
    description: 'صيانة احترافية للهاتف والكمبيوتر والأجهزة الإلكترونية',
    features: [
      'إصلاح سريع وموثوق',
      'قطع غيار أصلية',
      'فنيون متخصصون',
      'ضمان على الخدمة',
      'أسعار منافسة',
      'خدمة توصيل',
    ],
    how: [
      'تشخيص المشكلة',
      'إعطاء سعر مقابل الإصلاح',
      'إجراء الإصلاح',
      'اختبار الجهاز',
      'التسليم مع ضمان',
    ],
  },
  'home-services': {
    title: 'مساعد شخصي وخدمات منزلية',
    description: 'خدمات منزلية متنوعة وموثوقة',
    features: [
      'تنظيف وترتيب المنزل',
      'المساعدة في الطهي والتسوق',
      'رعاية كبار السن والأطفال',
      'إصلاح الأثاث والديكور',
      'تنظيم الحفلات',
      'خدمات أخرى مخصصة',
    ],
    how: [
      'طلب الخدمة',
      'تحديد التفاصيل والموعد',
      'تأكيد الحجز',
      'الحضور والقيام بالخدمة',
      'السداد والتقييم',
    ],
  },
};

const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971501234567';
const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '971501234567';

export default function ServiceDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const service = serviceDetails[id as string];

  if (!service) {
    return <div className="text-center py-8">الخدمة غير موجودة</div>;
  }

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
          <Link href="/services" className="text-gray-700 hover:text-red-600 flex items-center gap-2">
            <FaArrowRight />
            الخدمات
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">{service.title}</h2>
          <p className="text-xl">{service.description}</p>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Features */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold mb-8">المميزات</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature: string, index: number) => (
              <div key={index} className="card flex items-start gap-4">
                <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <p className="text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold mb-8">كيف تتم الخدمة</h3>
          <div className="space-y-4">
            {service.how.map((step: string, index: number) => (
              <div key={index} className="card flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="text-lg font-bold">{step}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="bg-red-600 text-white rounded-lg p-8 text-center">
          <h3 className="text-3xl font-bold mb-6">هل أنت مهتم بهذه الخدمة؟</h3>
          <p className="text-lg mb-8">تواصل معنا الآن للحصول على الخدمة الأفضل</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleCall}
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 flex items-center gap-2"
            >
              <FaPhone /> {SUPPORT_PHONE}
            </button>
            <button
              onClick={handleWhatsApp}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 flex items-center gap-2"
            >
              <FaWhatsapp /> واتس آب
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 971 Market. جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
