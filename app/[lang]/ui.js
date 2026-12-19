import { href, t, tx, PHONE, TEL, BOOK, SOCIAL, LANGS, LANG_LABEL, LANG_NAME, MAPS, thumbOf } from '@/lib/i18n';

export const Arrow = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" /></svg>
);
export const Play = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
);
export const PhoneIco = ({ s = 16, w = 1.8 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
);

// Multi-line heading from an array of lines.
export const Lines = ({ l }) => l.map((x, i) => (i ? [<br key={i} />, x] : x));

export function Nav({ lang, services }) {
  const d = t(lang);
  const L = (p) => href(lang, p);
  return (
    <header className="nav" id="nav">
      <div className="bar">
        <a className="brand" href={L('/')}><img src="/img/logo.png" alt="Dr. Javed's Veterinary Care" width="200" height="178" /><span>{d.name}<small>{d.role}</small></span></a>
        <nav className="links" aria-label="Main">
          <a href={L('/about')} data-nav="/about">{d.nav.about}</a>
          <div className="mm">
            <a className="mmt" href={L('/services')} data-nav="/services" aria-haspopup="true">{d.nav.services}<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m2 3.5 3 3 3-3" stroke="currentColor" strokeWidth="1.6" /></svg></a>
            <div className="mega">
              <div className="mgrid">
                {services.map((s) => (
                  <a key={s.slug} className="mi" href={L(`/services/${s.slug}`)}>
                    <span className="mth"><img src={thumbOf(s)} alt="" loading="lazy" width="52" height="52" /></span>
                    <span><b>{tx(s.title, lang)}</b><small>{tx(s.tag, lang)}</small></span>
                  </a>
                ))}
              </div>
              <a className="mall" href={L('/services')}>
                <img src="/img/stock/t/touch.webp" alt="" loading="lazy" />
                <span><b>{d.nav.all}</b><small>{d.svc.sub}</small><i><Arrow /></i></span>
              </a>
            </div>
          </div>
          <a href={L('/career')} data-nav="/career">{d.nav.career}</a>
          <a href={L('/gallery')} data-nav="/gallery">{d.nav.gallery}</a>
          <a href={L('/contact')} data-nav="/contact">{d.nav.contact}</a>
        </nav>
        <div className="nr">
          <div className="lsw" aria-label="Language">
            {LANGS.map((l) => (
              <a key={l} href={href(l, '/')} data-lang={l} lang={l} title={LANG_NAME[l]} className={l === lang ? 'on' : undefined}>{LANG_LABEL[l]}</a>
            ))}
          </div>
          <a className="btn btn-r ncall" href={TEL}>{d.nav.call}</a>
          <button className="burger" type="button" aria-label={d.nav.menu} aria-expanded="false" aria-controls="msheet"><i /><i /></button>
        </div>
      </div>
      <div className="msheet" id="msheet">
        <nav className="mlinks">
          <a href={L('/about')}>{d.nav.about}</a>
          <details>
            <summary>{d.nav.services}<svg width="14" height="14" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m2 3.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" /></svg></summary>
            <div className="msvc">
              {services.map((s) => (
                <a key={s.slug} href={L(`/services/${s.slug}`)}><span className="mth"><img src={thumbOf(s)} alt="" loading="lazy" width="52" height="52" /></span>{tx(s.title, lang)}</a>
              ))}
              <a className="mallm" href={L('/services')}>{d.nav.all} <Arrow s={14} /></a>
            </div>
          </details>
          <a href={L('/career')}>{d.nav.career}</a>
          <a href={L('/gallery')}>{d.nav.gallery}</a>
          <a href={L('/contact')}>{d.nav.contact}</a>
        </nav>
        <div className="mfoot">
          <a className="btn btn-r" href={TEL}><PhoneIco /> {PHONE}</a>
          <a className="btn btn-o" href={BOOK} target="_blank" rel="noopener">{d.hero.bookS}</a>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang }) {
  const d = t(lang);
  const L = (p) => href(lang, p);
  const m = d.foot.marquee;
  return (
    <footer id="contact">
      <div className="fbox">
        <div className="fcta">
          <div>
            <h2 className="split rv">{d.foot.h[0]}<br />{d.foot.h[1]} <em>{d.foot.h[2]}</em> {d.foot.h[3]}</h2>
            <p className="rv">{d.foot.p}</p>
            <div className="row rv">
              <button className="btn btn-w" type="button" data-copy={PHONE}>{PHONE}</button>
              <a className="btn" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.45)', color: '#fff' }} href={BOOK} target="_blank" rel="noopener">{d.foot.book}</a>
            </div>
          </div>
          <a className="badge rv" href={TEL} aria-label={d.nav.call}>
            <svg className="ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="circ" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs><text><textPath href="#circ">{d.foot.ring}</textPath></text></svg>
            <span className="ph"><PhoneIco s={26} w={2} /></span>
          </a>
        </div>
        <div className="marquee" aria-hidden="true"><div className="mt">{[...m, ...m].map((x, i) => [<span key={'s' + i}>{x}</span>, <i key={'i' + i}>✦</i>])}</div></div>
        <div className="fbot">
          <a className="fbrand" href={L('/')}><img src="/img/logo.png" alt="" width="200" height="178" /><span>{d.name}<small>{d.role}</small></span></a>
          <nav className="flinks">
            <a href={L('/about')}>{d.nav.about}</a><a href={L('/services')}>{d.nav.services}</a><a href={L('/career')}>{d.nav.career}</a><a href={L('/gallery')}>{d.nav.gallery}</a>
            {SOCIAL.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}
          </nav>
          <span className="fcopy">© <span id="y">{new Date().getFullYear()}</span> · <a href="https://www.drjaved.in">drjaved.in</a></span>
        </div>
      </div>
    </footer>
  );
}

// Inner-page header: big title + one line, optional image.
export function PageHead({ title, lead, img, children }) {
  return (
    <section className={`phead${img ? ' has-img' : ''}`}>
      {img && <div className="phimg"><img src={img} alt="" fetchPriority="high" /></div>}
      <div className="wrap phin">
        <h1 className="split">{title}</h1>
        {lead && <p className="up" style={{ animationDelay: '.35s' }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export const VideoDialog = () => (
  <dialog id="player"><button className="x" type="button" aria-label="Close video"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" /></svg></button><div className="box" /></dialog>
);

export function Visit({ lang }) {
  const v = t(lang).visit;
  return (
    <section className="wrap sec" id="visit">
      <h2 className="h2 rv"><Lines l={v.h} /></h2>
      <div className="vmap rv">
        <iframe id="vframe" src={MAPS.hospitalEmbed} title="Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className="vpanel">
          <button className="vtab on" type="button" data-map={MAPS.hospitalEmbed}><span><b>{v.hosp}</b><small>{v.hospAddr}</small><em className="open">{v.h24}</em></span><a href={MAPS.hospital} target="_blank" rel="noopener" aria-label="Directions">↗</a></button>
          <button className="vtab" type="button" data-map={MAPS.clinicEmbed}><span><b>{v.clinic}</b><small>{v.clinicAddr}</small><em className="open">{v.hours}</em></span><a href={MAPS.clinic} target="_blank" rel="noopener" aria-label="Directions">↗</a></button>
        </div>
      </div>
    </section>
  );
}
