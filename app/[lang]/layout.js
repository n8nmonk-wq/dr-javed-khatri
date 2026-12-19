import { notFound } from 'next/navigation';
import Script from 'next/script';
import { Manrope, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from 'next/font/google';
import { LANGS, isLang, t } from '@/lib/i18n';
import { getServices } from '@/lib/db';
import { Nav, Footer, VideoDialog } from './ui';
import '../site.css';
import '../pages.css';

const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-lat', display: 'swap' });
const deva = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '500', '600'], variable: '--f-deva', display: 'swap' });
const guj = Noto_Sans_Gujarati({ subsets: ['gujarati'], weight: ['400', '500', '600'], variable: '--f-guj', display: 'swap' });

export const revalidate = false; // static; admin saves trigger a rebuild of affected pages
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const base = 'https://dr-javed-khatri.monkmediaone.tech';
  return {
    metadataBase: new URL(base),
    title: { default: 'Dr. Javed Khatri — Horse Vet & Equine Surgeon in Ahmedabad', template: '%s · Dr. Javed Khatri' },
    description: 'Equine surgeon with 18+ years treating horses. Jethalaj Equine Hospital and Old City clinic, Ahmedabad. Call +91 99249 51413.',
    icons: { icon: '/img/logo.png' },
    alternates: { languages: { en: '/', hi: '/hi', gu: '/gu' } },
    openGraph: { images: ['/img/hero-vet-1600.webp'], locale: { en: 'en_IN', hi: 'hi_IN', gu: 'gu_IN' }[lang] },
  };
}

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const services = await getServices();
  return (
    <html lang={lang} className={`${manrope.variable} ${deva.variable} ${guj.variable}`}>
      <body data-lang={lang}>
        <Nav lang={lang} services={services} />
        <main id="top">{children}</main>
        <Footer lang={lang} />
        <div className="toaster" aria-live="polite" data-copied={t(lang).copied} data-err={t(lang).err} />
        <VideoDialog />
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
