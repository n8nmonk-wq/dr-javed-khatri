import { ensure, sql } from '@/lib/db';
import { ok, bad, clip, limited } from '@/lib/api';

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return ok();
  if (limited(req, 'apply')) return bad('Too many applications. Please call.', 429);
  const name = clip(b.name, 120), phone = clip(b.phone, 30);
  if (!name || !phone) return bad('Missing fields');
  const resume = /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(b.resume || '') ? clip(b.resume, 500) : null;
  if (!(await ensure().catch(() => false))) return bad('Applications are not set up yet. Please call.', 503);
  await sql()`insert into applications (role, name, phone, email, message, resume) values (${clip(b.role, 160)}, ${name}, ${phone}, ${clip(b.email, 160)}, ${clip(b.message, 3000)}, ${resume})`;
  return ok();
}
