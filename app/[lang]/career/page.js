import { t, tx } from '@/lib/i18n';
import { getRoles } from '@/lib/db';
import { PageHead } from '../ui';
import { ApplyForm } from '../forms';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang).car.h };
}

export default async function Career({ params }) {
  const { lang } = await params;
  const d = t(lang);
  const roles = await getRoles();
  return (
    <>
      <PageHead title={d.car.h} lead={d.car.lead} img="/img/stock/stalls.webp" />
      <section className="wrap sec cgrid">
        <div>
          <h2 className="h3 rv">{d.car.open}</h2>
          {roles.length ? (
            <ul className="roles">
              {roles.map((r) => (
                <li key={r.id} className="role rv">
                  <div>
                    <h3>{tx(r.title, lang)}</h3>
                    <div className="rmeta">{[tx(r.type, lang), tx(r.location, lang)].filter(Boolean).map((m) => <span key={m}>{m}</span>)}</div>
                    {tx(r.about, lang) && <p>{tx(r.about, lang)}</p>}
                  </div>
                  <a className="btn btn-o" href="#apply">{d.car.apply}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="none rv">{d.car.none}</p>
          )}
        </div>
        <div className="fcard rv">
          <h2 className="h3">{d.car.general}</h2>
          <ApplyForm d={d} roles={roles} lang={lang} />
        </div>
      </section>
    </>
  );
}
