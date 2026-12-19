import { NextResponse } from 'next/server';
import { checkLogin, sign, COOKIE, cookieOpts } from '@/lib/auth';
import { bad, limited } from '@/lib/api';

export async function POST(req) {
  if (limited(req, 'login', 8, 15 * 60 * 1000)) return bad('Too many attempts. Try again in 15 minutes.', 429);
  const { email, password } = await req.json().catch(() => ({}));
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) return bad('Admin login is not configured yet.', 503);
  const okLogin = await checkLogin(email, password).catch(() => false);
  if (!okLogin) { await new Promise((r) => setTimeout(r, 600)); return bad('Wrong email or password.', 401); }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sign(email.trim().toLowerCase()), cookieOpts);
  return res;
}
