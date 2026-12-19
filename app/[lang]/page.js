import { href, t, tx, PHONE, BOOK, MAPS, thumbOf } from '@/lib/i18n';
import { getServices } from '@/lib/db';
import { REVIEWS, GoogleG } from './reviews';
import { Arrow, Play, PhoneIco, Lines, Visit } from './ui';

const CLIPS = [['gll9kTzu6OU', 'dental'], ['Psgb-TYvz4o', 'rasping'], ['jl3l8CCW-u4', 'eye'], ['uGxoqTE5r_A', 'eye-worm'], ['RKrl28PBF_I', 'stable-exam'], ['Odkuygr7EYg', 'proud-flesh-leg'], ['CIZp_E8epME', 'injury']];

const ICONS = [
  <path key="a" d="M7 12.5V6.5a1.5 1.5 0 0 1 3 0V11m0-1.5V5a1.5 1.5 0 0 1 3 0v5m0-3.5a1.5 1.5 0 0 1 3 0V11m0-2a1.5 1.5 0 0 1 3 0v5.5A6.5 6.5 0 0 1 12.5 21H12a6 6 0 0 1-5-2.7L4.3 14a1.6 1.6 0 0 1 2.6-1.8L8 13.5" />,
  <path key="b" d="M4 20 15 9m2-2 3-3M14 4c2 0 6 4 6 6M9 15c-3 0-5 2-5 5m11-6c0 3-2 5-5 5" />,
  <path key="c" d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14Zm0 0 7-7" />,
];

export default async function Home({ params }) {
  const { lang } = await params;
  const d = t(lang);
  const L = (p) => href(lang, p);
  const services = await getServices();
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="info"><button type="button" data-copy={PHONE}><PhoneIco />{PHONE}</button><span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{d.hero.clinicHours}</span></div>
        <picture className="hbg">
          <source media="(max-width:700px)" srcSet="/img/hero-vet-m.webp" width="941" height="1672" />
          <img src="/img/hero-vet.webp" srcSet="/img/hero-vet-1600.webp 1600w, /img/hero-vet.webp 2400w" sizes="100vw" alt="An equine vet examining a bay horse in a stable" width="2400" height="1351" fetchPriority="high" />
        </picture>
        <div className="col l">
          <h1 className="split"><Lines l={d.hero.h1} /></h1>
          <a className="circle up" style={{ animationDelay: '.6s' }} href={BOOK} target="_blank" rel="noopener">{d.hero.book}</a>
          <div className="mcta up" style={{ animationDelay: '.6s' }}>
            <a className="btn btn-w" href={BOOK} target="_blank" rel="noopener">{d.hero.bookS}</a>
            <button className="btn mtour" type="button" data-v="ZiApPQYkJt0" data-wide><Play s={12} />{d.hero.tour}</button>
          </div>
        </div>
        <div className="col r">
          <div className="up" style={{ animationDelay: '.55s' }}>
            <p>{d.hero.sub}</p>
            <div className="stats"><div><b><span data-count="18">18</span>+</b><span>{d.hero.years}</span></div><div><b>5.0</b><span>{d.hero.hosp}</span></div><div><b>4.8</b><span>{d.hero.clinic}</span></div></div>
          </div>
        </div>
      </section>

      {/* CARE */}
      <section className="wrap sec" id="care">
        <h2 className="h2 rv"><Lines l={d.care.h} /></h2>
        <div className="cards">
          <a className="cc rv" href={L('/services/dental-care')}><img src="/img/dental.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 30%' }} /><span className="pill">{d.care.routine}</span><div className="row"><h3>{d.care.dental}</h3><span className="go"><Arrow /></span></div></a>
          <a className="cc rv" href={L('/services/eye-care')}><img src="/img/eye.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 40%' }} /><span className="pill">{d.care.sensitive}</span><div className="row"><h3>{d.care.eye}</h3><span className="go"><Arrow /></span></div></a>
          <a className="cc rv" href={L('/services/check-ups')}><img src="/img/stable-exam.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 30%' }} /><span className="pill">{d.care.stable}</span><div className="row"><h3>{d.care.check}</h3><span className="go"><Arrow /></span></div></a>
        </div>
      </section>

      {/* GENTLE HANDS */}
      <section className="wrap sec">
        <div className="gentle">
          <div className="gimg rv">
            <img src="/img/stock/touch.webp" alt="A hand resting on a horse's face" loading="lazy" />
            <span className="gchip"><i />{d.gentle.p[0][0]}</span>
          </div>
          <div className="gtxt">
            <h2 className="h2 rv"><Lines l={d.gentle.h} /></h2>
            <p className="gsub rv">{d.gentle.sub}</p>
            <ul className="glist">
              {d.gentle.p.map(([h, p], i) => (
                <li className="rv" key={h}><span className="gic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg></span><div><h3>{h}</h3><p>{p}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="svc" id="services">
        <div className="wrap">
          <div className="word rv">
            <div className="big">{d.svc.word}</div>
            {services.slice(0, 4).map((s, i) => (
              <span key={s.slug} className="chip" style={[{ left: '4%', top: '34%' }, { left: '14%', top: '4%', animationDelay: '-2s' }, { right: '14%', top: '4%', animationDelay: '-1s' }, { right: '4%', top: '34%', animationDelay: '-3s' }][i]}>{tx(s.title, lang)}</span>
            ))}
            <p className="sub">{d.svc.sub}</p>
          </div>
          <div className="list">
            {services.map((s) => (
              <a key={s.slug} className="it rv" href={L(`/services/${s.slug}`)}>
                <div><h3>{tx(s.title, lang)}</h3><p>{tx(s.line, lang)}</p></div>
                <span className="thumb"><img src={thumbOf(s)} alt="" loading="lazy" /></span>
                <span className="more">{d.svc.view}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOSPITAL */}
      <section className="wrap sec" id="hospital">
        <div className="hosp">
          <div className="hl rv">
            <span className="pill">{d.hosp.name}</span>
            <h2><Lines l={d.hosp.h} /></h2>
            <ul className="hf">{d.hosp.f.map((f) => <li key={f}><i />{f}</li>)}</ul>
            <a className="btn btn-r" href={L('/services/hospital-stay')}>{t(lang).svc.view} <Arrow s={14} /></a>
          </div>
          <div className="hv">
            <button className="vt rv" type="button" data-v="syV1fiW_9Lg" data-wide><img src="/img/stables-night-clean.jpg" alt="" loading="lazy" /><span className="pl"><Play s={16} /></span><span className="vl"><b>{d.hosp.night}</b><small>{d.hosp.watch}</small></span></button>
            <button className="vt rv" type="button" data-v="ZiApPQYkJt0" data-wide><img src="/img/paddock-clean.jpg" alt="" loading="lazy" /><span className="pl"><Play s={16} /></span><span className="vl"><b>{d.hosp.ground}</b><small>{d.hosp.watch}</small></span></button>
          </div>
        </div>
      </section>

      {/* CASES */}
      <section className="sec" id="cases">
        <div className="wrap railhead"><h2 className="h2 rv">{d.cases}</h2><div className="arrows"><button type="button" className="arw" data-dir="-1" aria-label="Previous"><svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" /></svg></button><button type="button" className="arw" data-dir="1" aria-label="Next"><Arrow s={18} /></button></div></div>
        <div className="rail" id="rail">
          {CLIPS.map(([id, img]) => (
            <button key={id} className="clip" type="button" data-v={id}><div className="th"><img src={`/img/${img}.jpg`} alt="" loading="lazy" /><span className="pl"><Play s={13} /></span></div><b>{d.clips[id]}</b></button>
          ))}
        </div>
        <div className="wrap"><div className="rprog"><i id="rbar" /></div></div>
      </section>

      {/* REVIEWS */}
      <section className="wrap sec revs" id="reviews">
        <h2 className="h2 rv"><Lines l={d.rev.h} /></h2>
        <div className="rbento">
          <div className="rscore rv">
            <div className="gline"><GoogleG /><span>{d.rev.g}</span></div>
            <div className="big5">5.0</div>
            <div className="stars">★★★★★</div>
            <p>{d.rev.of}</p>
            <div className="sub2"><b>4.8</b> ★ · {d.rev.clinic}</div>
            <a className="btn btn-w" href={MAPS.hospital} target="_blank" rel="noopener">{d.rev.all}</a>
          </div>
          <div className="rgrid">
            {REVIEWS.map((r) => (
              <a key={r.n} className="rcard" href={r.c ? MAPS.clinic : MAPS.hospital} target="_blank" rel="noopener">
                <div className="rh"><i>{r.n[0].toUpperCase()}</i><span><b>{r.n}</b><small>{r.w} · {r.c ? 'Clinic' : 'Hospital'}</small></span><GoogleG /></div>
                <div className="stars">★★★★★</div><p>{r.t}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <Visit lang={lang} />
    </>
  );
}
