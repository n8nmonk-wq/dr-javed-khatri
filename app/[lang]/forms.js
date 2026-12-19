'use client';
import { useState } from 'react';
import { upload } from '@vercel/blob/client';

function useSend(url) {
  const [state, setState] = useState('idle'); // idle | busy | done | error
  const send = async (body) => {
    setState('busy');
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  };
  return [state, send, setState];
}

const Field = ({ label, children }) => <label className="fld"><span>{label}</span>{children}</label>;

export function ContactForm({ d }) {
  const [state, send] = useSend('/api/contact');
  if (state === 'done') return <div className="fdone"><i /> {d.con.sent}</div>;
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); send(Object.fromEntries(f)); }}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="frow">
        <Field label={d.con.name}><input name="name" required maxLength={120} autoComplete="name" /></Field>
        <Field label={d.con.phone}><input name="phone" required type="tel" maxLength={30} autoComplete="tel" /></Field>
      </div>
      <Field label={d.con.msg}><textarea name="message" rows={4} maxLength={2000} required /></Field>
      {state === 'error' && <p className="ferr">{d.err}</p>}
      <button className="btn btn-r" disabled={state === 'busy'}>{state === 'busy' ? '…' : d.con.send}</button>
    </form>
  );
}

export function ApplyForm({ d, roles, lang }) {
  const [state, send, setState] = useSend('/api/apply');
  const [file, setFile] = useState(null);
  if (state === 'done') return <div className="fdone"><i /> {d.car.sent}</div>;
  const submit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    delete body.cv;
    if (file) {
      setState('busy');
      try {
        const b = await upload(`resumes/${file.name}`, file, { access: 'public', handleUploadUrl: '/api/upload', clientPayload: 'resume' });
        body.resume = b.url;
      } catch { setState('error'); return; }
    }
    send(body);
  };
  return (
    <form className="form" id="apply" onSubmit={submit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <Field label={d.car.role}>
        <select name="role" defaultValue="">
          <option value="">{d.car.any}</option>
          {roles.map((r) => { const v = (r.title?.[lang] || r.title?.en || ''); return <option key={r.id} value={r.title?.en || v}>{v}</option>; })}
        </select>
      </Field>
      <div className="frow">
        <Field label={d.car.name}><input name="name" required maxLength={120} autoComplete="name" /></Field>
        <Field label={d.car.phone}><input name="phone" required type="tel" maxLength={30} autoComplete="tel" /></Field>
      </div>
      <Field label={d.car.email}><input name="email" type="email" maxLength={160} autoComplete="email" /></Field>
      <Field label={d.car.msg}><textarea name="message" rows={4} maxLength={3000} /></Field>
      <label className="fld file"><span>{d.car.resume}</span><input name="cv" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} /><em>{file ? file.name : 'PDF · 5 MB'}</em></label>
      {state === 'error' && <p className="ferr">{d.err}</p>}
      <button className="btn btn-r" disabled={state === 'busy'}>{state === 'busy' ? '…' : d.car.send}</button>
    </form>
  );
}
