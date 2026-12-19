'use client';
import { useEffect, useState, useCallback } from 'react';
import { upload } from '@vercel/blob/client';

const LANGS = [['en', 'English'], ['hi', 'हिन्दी'], ['gu', 'ગુજરાતી']];
const TABS = [['services', 'Services'], ['gallery', 'Gallery'], ['roles', 'Careers'], ['applications', 'Applications'], ['messages', 'Messages'], ['account', 'Account']];

const api = async (path, opts = {}) => {
  const r = await fetch(`/api/admin/${path}`, { headers: { 'content-type': 'application/json' }, ...opts, body: opts.body ? JSON.stringify(opts.body) : undefined });
  if (r.status === 401) { location.href = '/admin/login'; throw new Error('Signed out'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Something went wrong');
  return j;
};

// Shrink large photos in the browser before uploading.
async function shrink(file, max = 1800, q = 0.82) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const img = await createImageBitmap(file).catch(() => null);
  if (!img) return file;
  const k = Math.min(1, max / Math.max(img.width, img.height));
  if (k === 1 && file.size < 400e3 && file.type === 'image/webp') return file;
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise((r) => c.toBlob(r, 'image/webp', q));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.webp', { type: 'image/webp' }) : file;
}

async function sendImage(file, folder) {
  const f = await shrink(file);
  const b = await upload(`${folder}/${f.name}`, f, { access: 'public', handleUploadUrl: '/api/upload' });
  return b.url;
}

// Full image plus a small copy for grids and menus, so pages load less data.
async function sendWithThumb(file, folder, size = 480) {
  const [url, t] = await Promise.all([sendImage(file, folder), shrink(file, size, 0.74)]);
  const tb = await upload(`${folder}/t-${t.name}`, t, { access: 'public', handleUploadUrl: '/api/upload' });
  return { url, thumb: tb.url };
}

const ytId = (v) => {
  const s = (v || '').trim();
  const m = s.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : s;
};

function useToast() {
  const [msg, setMsg] = useState(null);
  const show = useCallback((text, bad) => { setMsg({ text, bad }); setTimeout(() => setMsg(null), 2800); }, []);
  const el = msg && <div className={`atoast${msg.bad ? ' bad' : ''}`}>{msg.text}</div>;
  return [show, el];
}

const LangTabs = ({ lang, setLang }) => (
  <div className="ltabs">{LANGS.map(([k, n]) => <button key={k} type="button" className={k === lang ? 'on' : ''} onClick={() => setLang(k)}>{n}</button>)}</div>
);

const Field = ({ label, hint, children }) => <label className="af"><span>{label}{hint && <em>{hint}</em>}</span>{children}</label>;

const setL = (obj, lang, val) => ({ ...(obj || {}), [lang]: val });

export default function AdminApp() {
  const [tab, setTab] = useState('services');
  const [toast, toastEl] = useToast();
  const [menu, setMenu] = useState(false);
  useEffect(() => { const h = location.hash.slice(1); if (TABS.some(([k]) => k === h)) setTab(h); }, []);
  const go = (k) => { setTab(k); location.hash = k; setMenu(false); };
  return (
    <div className="shell">
      <aside className={`side${menu ? ' open' : ''}`}>
        <a className="sbrand" href="/" target="_blank" rel="noopener"><img src="/img/logo.png" alt="" /><span>Dr. Javed Khatri<small>View website ↗</small></span></a>
        <nav>{TABS.map(([k, n]) => <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => go(k)}>{n}</button>)}</nav>
        <button className="out" type="button" onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); location.href = '/admin/login'; }}>Sign out</button>
      </aside>
      <button className="mtoggle" type="button" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      <main className="amain">
        {tab === 'services' && <Services toast={toast} />}
        {tab === 'gallery' && <Gallery toast={toast} />}
        {tab === 'roles' && <Roles toast={toast} />}
        {tab === 'applications' && <Inbox kind="applications" toast={toast} />}
        {tab === 'messages' && <Inbox kind="messages" toast={toast} />}
        {tab === 'account' && <Account toast={toast} />}
      </main>
      {toastEl}
    </div>
  );
}

function useList(kind) {
  const [items, setItems] = useState(null);
  const [err, setErr] = useState('');
  const load = useCallback(() => api(kind).then(setItems).catch((e) => setErr(e.message)), [kind]);
  useEffect(() => { load(); }, [load]);
  return [items, setItems, load, err];
}

const Empty = ({ err }) => err ? <div className="notice">{err}</div> : <div className="loading">Loading…</div>;

/* ---------------- Services ---------------- */
const blankService = () => ({ slug: '', visible: true, img: '', video: '', photos: [], title: {}, tag: {}, line: {}, signs: { en: [], hi: [], gu: [] }, steps: [{ t: {}, d: {} }, { t: {}, d: {} }, { t: {}, d: {} }], isNew: true });

function Services({ toast }) {
  const [items, setItems, load, err] = useList('services');
  const [edit, setEdit] = useState(null);
  if (!items) return <Empty err={err} />;
  if (edit) return <ServiceEditor s={edit} close={() => { setEdit(null); load(); }} toast={toast} />;
  const move = async (i, dir) => {
    const a = [...items]; const j = i + dir; if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]]; setItems(a);
    await api('services', { method: 'POST', body: { action: 'order', ids: a.map((x) => x.slug) } }).catch((e) => toast(e.message, 1));
  };
  return (
    <>
      <header className="ah"><div><h1>Services</h1><p>Each service has its own page and appears in the menu.</p></div><button className="b pri" type="button" onClick={() => setEdit(blankService())}>Add service</button></header>
      <div className="rows">
        {items.map((s, i) => (
          <div className="rowi" key={s.slug}>
            <img src={s.img || '/img/logo.png'} alt="" />
            <div className="rt"><b>{s.title?.en}</b><small>/services/{s.slug}{!s.visible && ' · hidden'}</small></div>
            <div className="ra">
              <button className="ib" type="button" onClick={() => move(i, -1)} disabled={!i} aria-label="Move up">↑</button>
              <button className="ib" type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down">↓</button>
              <button className="b" type="button" onClick={() => setEdit(s)}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ImagePick({ value, onChange, folder, toast, withThumb }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="ipick">
      {value ? <img src={value} alt="" /> : <div className="ph">No image</div>}
      <div>
        <label className="b">{busy ? 'Uploading…' : 'Upload image'}<input type="file" accept="image/*" hidden disabled={busy} onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return; setBusy(true);
          try { onChange(withThumb ? await sendWithThumb(f, folder) : await sendImage(f, folder)); } catch (er) { toast('Upload failed: ' + er.message, 1); }
          setBusy(false); e.target.value = '';
        }} /></label>
      </div>
    </div>
  );
}

function ServiceEditor({ s: init, close, toast }) {
  const [s, setS] = useState(() => ({ ...blankService(), ...init, isNew: !!init.isNew }));
  const [lang, setLang] = useState('en');
  const [busy, setBusy] = useState(false);
  const up = (k, v) => setS((x) => ({ ...x, [k]: v }));
  const signs = (s.signs?.[lang] || []).join('\n');
  const save = async () => {
    setBusy(true);
    const { isNew, ...body } = s;
    body.video = ytId(body.video);
    body.signs = Object.fromEntries(LANGS.map(([k]) => [k, (s.signs?.[k] || []).map((x) => x.trim()).filter(Boolean)]));
    try { await api('services', { method: 'POST', body }); toast('Saved'); close(); } catch (e) { toast(e.message, 1); }
    setBusy(false);
  };
  const remove = async () => {
    if (!confirm(`Delete the "${s.title?.en}" page? This cannot be undone.`)) return;
    try { await api(`services?id=${encodeURIComponent(s.slug)}`, { method: 'DELETE' }); toast('Deleted'); close(); } catch (e) { toast(e.message, 1); }
  };
  return (
    <>
      <header className="ah"><div><button className="crumb" type="button" onClick={close}>← Services</button><h1>{s.title?.en || 'New service'}</h1></div>
        <div className="hb">{!s.isNew && <a className="b" href={`/services/${s.slug}`} target="_blank" rel="noopener">View page ↗</a>}<button className="b pri" type="button" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save'}</button></div></header>
      <div className="grid2">
        <section className="card">
          <h2>Page</h2>
          <Field label="Page address" hint={s.isNew ? 'lowercase, dashes' : 'fixed'}><div className="slug"><span>/services/</span><input value={s.slug} disabled={!s.isNew} onChange={(e) => up('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))} /></div></Field>
          <label className="tog"><input type="checkbox" checked={!!s.visible} onChange={(e) => up('visible', e.target.checked)} /><span>Show on website</span></label>
          <Field label="Cover image"><ImagePick value={s.img} onChange={(v) => setS((x) => ({ ...x, img: v.url, thumb: v.thumb }))} folder="services" toast={toast} withThumb /></Field>
          <Field label="YouTube video" hint="link or ID, optional"><input value={s.video || ''} onChange={(e) => up('video', e.target.value)} placeholder="https://youtube.com/shorts/…" /></Field>
          <Field label="Practice photos" hint="shown under the video">
            <div className="thumbs">
              {(s.photos || []).map((p, i) => (
                <div className="th" key={p + i}><img src={p} alt="" /><button type="button" onClick={() => up('photos', s.photos.filter((_, j) => j !== i))} aria-label="Remove">×</button></div>
              ))}
              <label className="th add">+<input type="file" accept="image/*" hidden onChange={async (e) => {
                const f = e.target.files?.[0]; if (!f) return;
                try { const u = await sendImage(f, 'services'); up('photos', [...(s.photos || []), u]); } catch (er) { toast('Upload failed: ' + er.message, 1); }
                e.target.value = '';
              }} /></label>
            </div>
          </Field>
        </section>
        <section className="card">
          <div className="ch"><h2>Words</h2><LangTabs lang={lang} setLang={setLang} /></div>
          <Field label="Title"><input value={s.title?.[lang] || ''} onChange={(e) => up('title', setL(s.title, lang, e.target.value))} /></Field>
          <Field label="Small label" hint="e.g. Routine"><input value={s.tag?.[lang] || ''} onChange={(e) => up('tag', setL(s.tag, lang, e.target.value))} /></Field>
          <Field label="One line" hint="the hook under the title"><input value={s.line?.[lang] || ''} onChange={(e) => up('line', setL(s.line, lang, e.target.value))} /></Field>
          <Field label="When to call" hint="one per line"><textarea rows={4} value={signs} onChange={(e) => up('signs', { ...(s.signs || {}), [lang]: e.target.value.split('\n') })} /></Field>
          <div className="af"><span>How it is handled</span>
            {(s.steps || []).map((st, i) => (
              <div className="step" key={i}>
                <input placeholder="Step name" value={st.t?.[lang] || ''} onChange={(e) => up('steps', s.steps.map((x, j) => j === i ? { ...x, t: setL(x.t, lang, e.target.value) } : x))} />
                <input placeholder="One short line" value={st.d?.[lang] || ''} onChange={(e) => up('steps', s.steps.map((x, j) => j === i ? { ...x, d: setL(x.d, lang, e.target.value) } : x))} />
                <button className="ib" type="button" aria-label="Remove step" onClick={() => up('steps', s.steps.filter((_, j) => j !== i))}>×</button>
              </div>
            ))}
            <button className="b sm" type="button" onClick={() => up('steps', [...(s.steps || []), { t: {}, d: {} }])}>Add step</button>
          </div>
          {lang !== 'en' && <p className="tip">Empty fields fall back to English on the website.</p>}
        </section>
      </div>
      {!s.isNew && <button className="b danger" type="button" onClick={remove}>Delete this service</button>}
    </>
  );
}

/* ---------------- Gallery ---------------- */
function Gallery({ toast }) {
  const [items, setItems, load, err] = useList('gallery');
  const [lang, setLang] = useState('en');
  const [busy, setBusy] = useState(0);
  if (!items) return <Empty err={err} />;
  const add = async (files) => {
    setBusy(files.length);
    for (const f of files) {
      try { const { url, thumb } = await sendWithThumb(f, 'gallery', 800); await api('gallery', { method: 'POST', body: { url, thumb, caption: {} } }); }
      catch (e) { toast(`${f.name}: ${e.message}`, 1); }
      setBusy((n) => n - 1);
    }
    load(); toast('Photos added');
  };
  const move = async (i, dir) => {
    const a = [...items]; const j = i + dir; if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]]; setItems(a);
    await api('gallery', { method: 'POST', body: { action: 'order', ids: a.map((x) => x.id) } }).catch((e) => toast(e.message, 1));
  };
  const saveCap = async (g) => { try { await api('gallery', { method: 'POST', body: { id: g.id, url: g.url, thumb: g.thumb, caption: g.caption } }); toast('Caption saved'); } catch (e) { toast(e.message, 1); } };
  const remove = async (g) => {
    if (!confirm('Remove this photo from the gallery?')) return;
    try { await api(`gallery?id=${g.id}`, { method: 'DELETE' }); setItems(items.filter((x) => x.id !== g.id)); toast('Removed'); } catch (e) { toast(e.message, 1); }
  };
  return (
    <>
      <header className="ah"><div><h1>Gallery</h1><p>{items.length} photos. Large photos are resized before upload.</p></div>
        <div className="hb"><LangTabs lang={lang} setLang={setLang} /><label className="b pri">{busy ? `Uploading ${busy}…` : 'Upload photos'}<input type="file" accept="image/*" multiple hidden disabled={!!busy} onChange={(e) => { const f = [...(e.target.files || [])]; e.target.value = ''; if (f.length) add(f); }} /></label></div></header>
      <div className="ggrid">
        {items.map((g, i) => (
          <div className="gcard" key={g.id}>
            <img src={g.thumb || g.url} alt="" />
            <input placeholder={`Caption (${lang})`} value={g.caption?.[lang] || ''} onChange={(e) => setItems(items.map((x) => x.id === g.id ? { ...x, caption: setL(x.caption, lang, e.target.value) } : x))} onBlur={() => saveCap(items.find((x) => x.id === g.id))} />
            <div className="gact">
              <button className="ib" type="button" onClick={() => move(i, -1)} disabled={!i} aria-label="Move earlier">←</button>
              <button className="ib" type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move later">→</button>
              <button className="ib del" type="button" onClick={() => remove(g)} aria-label="Remove">×</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- Careers ---------------- */
function Roles({ toast }) {
  const [items, , load, err] = useList('roles');
  const [edit, setEdit] = useState(null);
  const [lang, setLang] = useState('en');
  if (!items) return <Empty err={err} />;
  if (edit) {
    const up = (k, v) => setEdit((x) => ({ ...x, [k]: v }));
    const save = async () => { try { await api('roles', { method: 'POST', body: edit }); toast('Saved'); setEdit(null); load(); } catch (e) { toast(e.message, 1); } };
    const remove = async () => { if (!confirm('Delete this role?')) return; try { await api(`roles?id=${edit.id}`, { method: 'DELETE' }); setEdit(null); load(); } catch (e) { toast(e.message, 1); } };
    return (
      <>
        <header className="ah"><div><button className="crumb" type="button" onClick={() => setEdit(null)}>← Careers</button><h1>{edit.title?.en || 'New role'}</h1></div><button className="b pri" type="button" onClick={save}>Save</button></header>
        <section className="card narrow">
          <div className="ch"><label className="tog"><input type="checkbox" checked={!!edit.open} onChange={(e) => up('open', e.target.checked)} /><span>Open for applications</span></label><LangTabs lang={lang} setLang={setLang} /></div>
          <Field label="Role title"><input value={edit.title?.[lang] || ''} onChange={(e) => up('title', setL(edit.title, lang, e.target.value))} /></Field>
          <Field label="Type" hint="e.g. Full-time"><input value={edit.type?.[lang] || ''} onChange={(e) => up('type', setL(edit.type, lang, e.target.value))} /></Field>
          <Field label="Location"><input value={edit.location?.[lang] || ''} onChange={(e) => up('location', setL(edit.location, lang, e.target.value))} /></Field>
          <Field label="About the role" hint="one or two lines"><textarea rows={3} value={edit.about?.[lang] || ''} onChange={(e) => up('about', setL(edit.about, lang, e.target.value))} /></Field>
        </section>
        {edit.id && <button className="b danger" type="button" onClick={remove}>Delete this role</button>}
      </>
    );
  }
  return (
    <>
      <header className="ah"><div><h1>Careers</h1><p>Open roles show on the Career page. With none open, visitors can still send their details.</p></div><button className="b pri" type="button" onClick={() => setEdit({ open: true, title: {}, type: {}, location: {}, about: {} })}>Add role</button></header>
      {items.length ? (
        <div className="rows">{items.map((r) => (
          <div className="rowi" key={r.id}><div className="rt"><b>{r.title?.en}</b><small>{[r.type?.en, r.location?.en].filter(Boolean).join(' · ')}{!r.open && ' · closed'}</small></div><div className="ra"><button className="b" type="button" onClick={() => setEdit(r)}>Edit</button></div></div>
        ))}</div>
      ) : <div className="notice soft">No roles yet.</div>}
    </>
  );
}

/* ---------------- Applications & messages ---------------- */
function Inbox({ kind, toast }) {
  const [items, setItems, , err] = useList(kind);
  if (!items) return <Empty err={err} />;
  const remove = async (x) => { if (!confirm('Delete this entry?')) return; try { await api(`${kind}?id=${x.id}`, { method: 'DELETE' }); setItems(items.filter((y) => y.id !== x.id)); } catch (e) { toast(e.message, 1); } };
  const when = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <>
      <header className="ah"><div><h1>{kind === 'applications' ? 'Applications' : 'Messages'}</h1><p>{items.length} received</p></div></header>
      {items.length ? (
        <div className="inbox">{items.map((x) => (
          <article className="msg" key={x.id}>
            <div className="mh"><b>{x.name}</b>{x.role && <span className="tag">{x.role}</span>}<time>{when(x.created_at)}</time></div>
            <div className="mc"><a href={`tel:${x.phone}`}>{x.phone}</a>{x.email && <a href={`mailto:${x.email}`}>{x.email}</a>}{x.resume && <a href={x.resume} target="_blank" rel="noopener">CV ↗</a>}</div>
            {x.message && <p>{x.message}</p>}
            <button className="ib del" type="button" onClick={() => remove(x)} aria-label="Delete">×</button>
          </article>
        ))}</div>
      ) : <div className="notice soft">Nothing yet.</div>}
    </>
  );
}

/* ---------------- Account ---------------- */
function Account({ toast }) {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget));
    if (f.next !== f.again) { toast('New passwords do not match', 1); return; }
    setBusy(true);
    try { await api('password', { method: 'POST', body: { current: f.current, next: f.next } }); toast('Password changed'); e.target.reset(); } catch (er) { toast(er.message, 1); }
    setBusy(false);
  };
  return (
    <>
      <header className="ah"><div><h1>Account</h1><p>Change the admin password. The email stays as set in Vercel.</p></div></header>
      <form className="card narrow" onSubmit={submit}>
        <Field label="Current password"><input name="current" type="password" required autoComplete="current-password" /></Field>
        <Field label="New password" hint="10+ characters"><input name="next" type="password" required minLength={10} autoComplete="new-password" /></Field>
        <Field label="New password again"><input name="again" type="password" required minLength={10} autoComplete="new-password" /></Field>
        <button className="b pri" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
      </form>
    </>
  );
}
