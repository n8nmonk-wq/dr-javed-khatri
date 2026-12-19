import { Manrope, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from 'next/font/google';
import './admin.css';

const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-lat' });
const deva = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '600'], variable: '--f-deva' });
const guj = Noto_Sans_Gujarati({ subsets: ['gujarati'], weight: ['400', '600'], variable: '--f-guj' });

export const metadata = { title: 'Admin · Dr. Javed Khatri', robots: { index: false, follow: false }, icons: { icon: '/img/logo.png' } };

export default function AdminLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${deva.variable} ${guj.variable}`}>
      <body className="adm">{children}</body>
    </html>
  );
}
