import { t, tx, thumbOf } from '@/lib/i18n';
import { getGallery } from '@/lib/db';
import { PageHead } from '../ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang).gal.h };
}

export default async function Gallery({ params }) {
  const { lang } = await params;
  const d = t(lang);
  const items = await getGallery();
  return (
    <>
      <PageHead title={d.gal.h} lead={d.gal.lead} />
      <section className="wrap">
        {items.length ? (
          <div className="masonry">
            {items.map((g) => (
              <button key={g.id} className="gi rv" type="button" data-full={g.url} data-cap={tx(g.caption, lang)}>
                <img src={thumbOf(g)} alt={tx(g.caption, lang)} loading="lazy" />
                {tx(g.caption, lang) && <span>{tx(g.caption, lang)}</span>}
              </button>
            ))}
          </div>
        ) : <p className="none">{d.gal.empty}</p>}
      </section>
      <dialog id="lightbox"><button className="x" type="button" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" /></svg></button><button className="lbn prev" type="button" aria-label="Previous">‹</button><figure><img alt="" /><figcaption /></figure><button className="lbn next" type="button" aria-label="Next">›</button></dialog>
    </>
  );
}
