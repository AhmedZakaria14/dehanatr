import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import { siteImages } from '@/lib/siteImages';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CallButton from '@/components/CallButton';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paintriyadh.com/services/wallpaper' },
  title: 'تركيب ورق جدران الرياض | أفضل أنواع الورق بتركيب احترافي',
  description: 'تركيب ورق جدران بالرياض للمنازل والفنادق والمكاتب. جميع الأنواع والتصاميم. معلم دهانات الرياض ☎️ 0598971755',
};

export default function WallpaperServicePage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <section className="relative bg-dark-primary text-white py-20">
          <div className="absolute inset-0 opacity-30">
            <Image 
              src={siteImages.servicePages.wallpaper}
              alt="ورق جدران الرياض"
              fill
              className="object-cover"
              priority
              
            />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">تركيب ورق جدران بالرياض</h1>
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              لمسة جمالية سريعة وأنيقة لغرفتك مع تركيب احترافي بدون فقاعات.
            </p>
          </div>
        </section>
      <section dir="rtl" className="mx-auto max-w-4xl px-5 py-8 text-right">
          <h2 className="mb-3 text-xl font-bold">ما المعلومات المطلوبة لتقدير التكلفة؟</h2>
          <p className="leading-8">قِس عرض كل جدار وارتفاعه، وأرسل مقاس اللفة وطول تكرار النقشة. مطابقة النقشة بين الشرائح قد تغيّر عدد اللفات المطلوبة.</p>
          <nav aria-label="خدمات مرتبطة" className="mt-4 flex flex-wrap gap-4">
            <a className="underline underline-offset-4" href="/services/shelters">تركيب مظلات بالرياض</a>
            <a className="underline underline-offset-4" href="/services/tiles">تركيب قرميد بالرياض</a>
          </nav>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://www.paintriyadh.com/"},{"@type":"ListItem","position":2,"name":"تركيب ورق جدران بالرياض","item":"https://www.paintriyadh.com/services/wallpaper"}]},{"@type":"Service","name":"تركيب ورق جدران بالرياض","url":"https://www.paintriyadh.com/services/wallpaper","areaServed":"الرياض"}]}) }} />
      </main>
      <Footer />
      <WhatsAppButton />
      <CallButton />
    </>
  );
}
