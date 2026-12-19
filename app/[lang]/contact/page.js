import { t, PHONE, TEL, BOOK } from '@/lib/i18n';
import { PageHead, PhoneIco, Arrow, Visit } from '../ui';
import { ContactForm } from '../forms';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang).con.h };
}

export default async function Contact({ params }) {
  const { lang } = await params;
  const d = t(lang);
  return (
    <>
      <PageHead title={d.con.h} lead={d.con.lead} />
      <section className="wrap ccards">
        <a className="ccard dark rv" href={TEL}>
          <span className="cic"><PhoneIco s={22} /></span>
          <div><small>{d.con.call}</small><b>{PHONE}</b><em>{d.visit.h24} · {d.visit.hosp}</em></div>
        </a>
        <a className="ccard rv" href={BOOK} target="_blank" rel="noopener">
          <span className="cic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4m8-4v4" /></svg></span>
          <div><small>{d.con.book}</small><b>{d.hero.bookS}</b><em>{d.con.bookSub}</em></div>
          <i className="go"><Arrow /></i>
        </a>
        <div className="ccard form-card rv">
          <h2 className="h3">{d.con.write}</h2>
          <ContactForm d={d} />
        </div>
      </section>
      <Visit lang={lang} />
    </>
  );
}
