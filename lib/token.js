import crypto from 'node:crypto';

export const COOKIE = 'djk_admin';
const WEEK = 60 * 60 * 24 * 7;

const secret = () =>
  process.env.SESSION_SECRET ||
  crypto.createHash('sha256').update(`${process.env.ADMIN_EMAIL}|${process.env.ADMIN_PASSWORD}|djk`).digest('hex');

const b64 = (s) => Buffer.from(s).toString('base64url');
const mac = (s) => crypto.createHmac('sha256', secret()).update(s).digest('base64url');

export function sign(email) {
  const body = b64(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + WEEK }));
  return `${body}.${mac(body)}`;
}

export function verify(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const want = mac(body);
  if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    return p.x > Date.now() / 1000 ? p : null;
  } catch { return null; }
}

