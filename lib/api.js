import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export const ok = (data = { ok: true }) => NextResponse.json(data);
export const bad = (error, status = 400) => NextResponse.json({ error }, { status });
export const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
export const refresh = () => { revalidatePath('/[lang]', 'layout'); revalidatePath('/sitemap.xml'); };

// Very small per-instance rate limit for public forms and login.
const hits = new Map();
export function limited(req, key, max = 5, windowMs = 10 * 60 * 1000) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  const k = `${key}:${ip}`, now = Date.now();
  const h = (hits.get(k) || []).filter((t) => now - t < windowMs);
  h.push(now); hits.set(k, h);
  return h.length > max;
}
