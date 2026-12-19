import { href, t } from '@/lib/i18n';
import { Lines, Play, Visit } from '../ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang).about.h };
}

export default async function About({ params }) {
  const { lang } = await params;
  const d = t(lang);
  return (
    <>
      <section className="ahero">
        <div className="wrap ain">
          <div className="atext">
            <span className="pill up">{d.role}</span>
            <h1 className="split">{d.name}</h1>
            <p className="up" style={{ animationDelay: '.35s' }}>{d.about.lead}</p>
            <div className="astats up" style={{ animationDelay: '.45s' }}>
              <div><b>18+</b><span>{d.hero.years}</span></div>
              <div><b>5.0</b><span>{d.hero.hosp}</span></div>
              <div><b>4.8</b><span>{d.hero.clinic}</span></div>
            </div>
          </div>
          <div className="jcard aport up" style={{ animationDelay: '.2s' }}>
            <img src="/img/portrait-cut.webp" alt={d.name} width="1100" height="1003" />
            <div className="jname"><b>{d.name}</b><span>{d.role} · Ahmedabad</span></div>
          </div>
        </div>
      </section>

      <section className="wrap sec" id="journey">
        <h2 className="h2 rv"><Lines l={d.about.journey} /></h2>
        <div className="jgrid one">
          <ol className="tl" id="acupuncture">
            {d.tl.map(([w, h, p]) => (
              <li className="rv" key={h}><span className="dot" /><div><small>{w}</small><h3>{h}</h3><p>{p}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap sec">
        <div className="recog">
          <div className="letter rv"><img src="/img/ivsa-letter.jpg" alt="Thank-you letter from the IVSA President to Dr. Javed Khatri" width="794" height="992" loading="lazy" /></div>
          <div className="rv">
            <span className="tag">{d.about.date}</span>
            <h2>{d.about.ivsa}</h2>
            <blockquote>{d.about.quote}<cite>{d.about.cite}</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="hosp">
          <div className="hl rv">
            <span className="pill">{d.hosp.name}</span>
            <h2><Lines l={d.hosp.h} /></h2>
            <ul className="hf">{d.hosp.f.map((f) => <li key={f}><i />{f}</li>)}</ul>
            <a className="btn btn-r" href={href(lang, '/services/hospital-stay')}>{d.svc.view}</a>
          </div>
          <div className="hv">
            <button className="vt rv" type="button" data-v="syV1fiW_9Lg" data-wide><img src="/img/stables-night-clean.jpg" alt="" loading="lazy" /><span className="pl"><Play s={16} /></span><span className="vl"><b>{d.hosp.night}</b><small>{d.hosp.watch}</small></span></button>
            <button className="vt rv" type="button" data-v="ZiApPQYkJt0" data-wide><img src="/img/paddock-clean.jpg" alt="" loading="lazy" /><span className="pl"><Play s={16} /></span><span className="vl"><b>{d.hosp.ground}</b><small>{d.hosp.watch}</small></span></button>
          </div>
        </div>
      </section>

      <Visit lang={lang} />
    </>
  );
}
