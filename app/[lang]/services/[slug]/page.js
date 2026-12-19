import { notFound } from 'next/navigation';
import { href, t, tx, TEL, BOOK, thumbOf } from '@/lib/i18n';
import { getService, getServices } from '@/lib/db';
import { Arrow, Play, PhoneIco } from '../../ui';

export const dynamicParams = true;

export async function generateStaticParams() {
  const list = await getServices();
  return list.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return { title: tx(s.title, lang), description: tx(s.line, lang), openGraph: { images: [s.img] } };
}

export default async function Service({ params }) {
  const { lang, slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  const d = t(lang);
  const L = (p) => href(lang, p);
  const others = (await getServices()).filter((x) => x.slug !== slug);
  const signs = (s.signs && (s.signs[lang]?.length ? s.signs[lang] : s.signs.en)) || [];
  const photos = (s.photos || []).filter(Boolean);
  return (
    <>
      <section className="shero">
        <img className="shbg" src={s.img} alt="" fetchPriority="high" />
        <div className="wrap shin">
          <a className="crumb up" href={L('/services')}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" /></svg>{d.svc.h}</a>
          <span className="pill up" style={{ animationDelay: '.1s' }}>{tx(s.tag, lang)}</span>
          <h1 className="split">{tx(s.title, lang)}</h1>
          <p className="up" style={{ animationDelay: '.35s' }}>{tx(s.line, lang)}</p>
          <div className="shcta up" style={{ animationDelay: '.45s' }}>
            <a className="btn btn-w" href={BOOK} target="_blank" rel="noopener">{d.hero.bookS}</a>
            <a className="btn btn-ghost" href={TEL}><PhoneIco /> {d.nav.call}</a>
          </div>
        </div>
      </section>

      {signs.length > 0 && (
        <section className="wrap sec">
          <div className="when">
            <h2 className="h2 rv">{d.svc.when}</h2>
            <ul className="signs">
              {signs.map((x, i) => <li className="rv" key={i}><i />{x}</li>)}
            </ul>
          </div>
        </section>
      )}

      {s.steps?.length > 0 && (
        <section className="wrap sec">
          <h2 className="h2 rv">{d.svc.how}</h2>
          <ol className="flow">
            {s.steps.map((st, i) => (
              <li className="rv" key={i}>
                <span className="fdot" />
                <h3>{tx(st.t, lang)}</h3>
                <p>{tx(st.d, lang)}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {(s.video || photos.length > 0) && (
        <section className="wrap sec">
          <h2 className="h2 rv">{d.svc.from}</h2>
          <div className={`practice n${(s.video ? 1 : 0) + photos.length}`}>
            {s.video && (
              <button className="pv rv" type="button" data-v={s.video}>
                <img src={photos[0] || s.img} alt="" loading="lazy" />
                <span className="pl"><Play s={18} /></span>
                <b>{d.svc.watch}</b>
              </button>
            )}
            {photos.slice(s.video ? 1 : 0).map((p) => (
              <div className="pp rv" key={p}><img src={p} alt="" loading="lazy" /></div>
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="sec">
          <div className="wrap"><h2 className="h2 rv">{d.svc.other}</h2></div>
          <div className="orail">
            {others.map((o) => (
              <a key={o.slug} className="ocard" href={L(`/services/${o.slug}`)}>
                <img src={thumbOf(o)} alt="" loading="lazy" />
                <span><b>{tx(o.title, lang)}</b><i><Arrow s={14} /></i></span>
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
