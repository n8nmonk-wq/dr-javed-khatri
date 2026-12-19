import { ensure, sql } from '@/lib/db';
import { ok, bad, clip, limited } from '@/lib/api';

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return ok();
  if (limited(req, 'contact')) return bad('Too many messages. Please call.', 429);
  const name = clip(b.name, 120), phone = clip(b.phone, 30), message = clip(b.message, 2000);
  if (!name || !phone || !message) return bad('Missing fields');
  if (!(await ensure().catch(() => false))) return bad('Messages are not set up yet. Please call.', 503);
  await sql()`insert into messages (name, phone, message) values (${name}, ${phone}, ${message})`;
  return ok();
}
