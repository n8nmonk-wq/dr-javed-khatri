import { href, t, tx } from '@/lib/i18n';
import { getServices } from '@/lib/db';
import { Arrow, PageHead } from '../ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang).svc.h };
}

export default async function Services({ params }) {
  const { lang } = await params;
  const d = t(lang);
  const services = await getServices();
  return (
    <>
      <PageHead title={d.svc.h} lead={d.svc.lead} />
      <section className="wrap sgrid">
        {services.map((s, i) => (
          <a key={s.slug} className={`scard rv${i < 2 ? ' big' : ''}`} href={href(lang, `/services/${s.slug}`)}>
            <img src={s.img} alt="" loading={i < 2 ? 'eager' : 'lazy'} />
            <span className="pill">{tx(s.tag, lang)}</span>
            <div className="sct">
              <div><h2>{tx(s.title, lang)}</h2><p>{tx(s.line, lang)}</p></div>
              <span className="go"><Arrow /></span>
            </div>
          </a>
        ))}
      </section>
    </>
  );
}
