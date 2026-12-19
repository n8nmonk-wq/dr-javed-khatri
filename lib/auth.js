import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { getSetting, setSetting, hasDb } from './db';

import { COOKIE, verify } from './token';
export { COOKIE, sign, verify } from './token';
const WEEK = 60 * 60 * 24 * 7;

export async function isAdmin() {
  const c = await cookies();
  return !!verify(c.get(COOKIE)?.value);
}

export const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: WEEK };

const same = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};

export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
}

function checkHash(pw, stored) {
  const [salt, h] = stored.split(':');
  return same(crypto.scryptSync(pw, salt, 64).toString('hex'), h);
}

export async function checkLogin(email, pw) {
  const E = process.env.ADMIN_EMAIL, P = process.env.ADMIN_PASSWORD;
  if (!E || !email || !pw) return false;
  if (!same(email.trim().toLowerCase(), E.trim().toLowerCase())) return false;
  const stored = hasDb() ? await getSetting('admin_pw').catch(() => null) : null;
  if (stored) return checkHash(pw, stored);
  return !!P && same(pw, P);
}

export async function changePassword(current, next) {
  if (!(await checkLogin(process.env.ADMIN_EMAIL, current))) return 'Current password is wrong.';
  if (!next || next.length < 10) return 'New password must be at least 10 characters.';
  if (!hasDb()) return 'Connect the database first.';
  await setSetting('admin_pw', hashPassword(next));
  return null;
}
