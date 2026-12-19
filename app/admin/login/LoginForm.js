'use client';
import { useState } from 'react';

export default function LoginForm() {
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f) });
    if (r.ok) { location.href = '/admin'; return; }
    setErr((await r.json().catch(() => ({}))).error || 'Could not sign in.'); setBusy(false);
  };
  return (
    <div className="login">
      <form className="lcard" onSubmit={submit}>
        <img src="/img/logo.png" alt="" width="64" height="57" />
        <h1>Admin</h1>
        <p>Dr. Javed Khatri · website</p>
        <label><span>Email</span><input name="email" type="email" required autoComplete="username" autoFocus /></label>
        <label><span>Password</span><input name="password" type="password" required autoComplete="current-password" /></label>
        {err && <div className="err">{err}</div>}
        <button className="b pri" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a className="back" href="/">← Back to website</a>
      </form>
    </div>
  );
}
