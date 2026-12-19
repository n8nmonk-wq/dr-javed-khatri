import { isAdmin } from '@/lib/auth';
import { del } from '@vercel/blob';
import { ensure, sql, hasDb } from '@/lib/db';
import { ok, bad, refresh } from '@/lib/api';

const KINDS = ['services', 'gallery', 'roles', 'applications', 'messages'];
const isBlob = (u) => /\.blob\.vercel-storage\.com\//.test(u || '');

async function guard(params) {
  const { kind } = await params;
  if (!KINDS.includes(kind)) return [null, bad('Unknown section', 404)];
  if (!hasDb()) return [null, bad('Database is not connected yet. Add DATABASE_URL in Vercel.', 503)];
  await ensure();
  return [kind, null];
}

export async function GET(_req, { params }) {
  if (!(await isAdmin())) return bad('Not signed in', 401);
  const [kind, err] = await guard(params); if (err) return err;
  const q = sql();
  if (kind === 'services') return ok((await q`select * from services order by sort, slug`).map((r) => ({ slug: r.slug, sort: r.sort, visible: r.visible, ...r.data })));
  if (kind === 'gallery') return ok(await q`select * from gallery order by sort, id`);
  if (kind === 'roles') return ok((await q`select * from roles order by sort, id`).map((r) => ({ id: r.id, open: r.open, sort: r.sort, ...r.data })));
  if (kind === 'applications') return ok(await q`select * from applications order by created_at desc limit 500`);
  return ok(await q`select * from messages order by created_at desc limit 500`);
}

export async function POST(req, { params }) {
  if (!(await isAdmin())) return bad('Not signed in', 401);
  const [kind, err] = await guard(params); if (err) return err;
  const b = await req.json().catch(() => null);
  if (!b) return bad('Bad request');
  const q = sql();

  if (b.action === 'order' && Array.isArray(b.ids)) {
    const table = { services: 'services', gallery: 'gallery', roles: 'roles' }[kind];
    if (!table) return bad('Cannot reorder');
    for (const [i, id] of b.ids.entries()) {
      if (kind === 'services') await q`update services set sort = ${i} where slug = ${String(id)}`;
      if (kind === 'gallery') await q`update gallery set sort = ${i} where id = ${Number(id)}`;
      if (kind === 'roles') await q`update roles set sort = ${i} where id = ${Number(id)}`;
    }
    refresh(); return ok();
  }

  if (kind === 'services') {
    const { slug, sort = 0, visible = true, ...data } = b;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || '')) return bad('Page address must be lowercase letters, numbers and dashes.');
    if (!data.title?.en) return bad('English title is required.');
    await q`insert into services (slug, sort, visible, data, updated_at) values (${slug}, ${Number(sort)}, ${!!visible}, ${JSON.stringify(data)}, now())
            on conflict (slug) do update set sort = excluded.sort, visible = excluded.visible, data = excluded.data, updated_at = now()`;
    refresh(); return ok();
  }
  if (kind === 'gallery') {
    if (!b.url) return bad('Image is required.');
    if (b.id) await q`update gallery set url = ${b.url}, thumb = ${b.thumb || null}, caption = ${JSON.stringify(b.caption || {})} where id = ${Number(b.id)}`;
    else {
      const m = await q`select coalesce(max(sort), -1) + 1 as n from gallery`;
      await q`insert into gallery (url, thumb, caption, sort) values (${b.url}, ${b.thumb || null}, ${JSON.stringify(b.caption || {})}, ${m[0].n})`;
    }
    refresh(); return ok();
  }
  if (kind === 'roles') {
    const { id, open = true, sort, ...data } = b;
    if (!data.title?.en) return bad('English title is required.');
    if (id) await q`update roles set data = ${JSON.stringify(data)}, open = ${!!open} where id = ${Number(id)}`;
    else {
      const m = await q`select coalesce(max(sort), -1) + 1 as n from roles`;
      await q`insert into roles (data, open, sort) values (${JSON.stringify(data)}, ${!!open}, ${m[0].n})`;
    }
    refresh(); return ok();
  }
  return bad('Read-only section');
}

export async function DELETE(req, { params }) {
  if (!(await isAdmin())) return bad('Not signed in', 401);
  const [kind, err] = await guard(params); if (err) return err;
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return bad('Missing id');
  const q = sql();
  if (kind === 'services') await q`delete from services where slug = ${id}`;
  if (kind === 'gallery') {
    const r = await q`delete from gallery where id = ${Number(id)} returning url, thumb`;
    const urls = [r[0]?.url, r[0]?.thumb].filter(isBlob);
    if (urls.length) await del(urls).catch(() => {});
  }
  if (kind === 'roles') await q`delete from roles where id = ${Number(id)}`;
  if (kind === 'applications') {
    const r = await q`delete from applications where id = ${Number(id)} returning resume`;
    if (isBlob(r[0]?.resume)) await del(r[0].resume).catch(() => {});
  }
  if (kind === 'messages') await q`delete from messages where id = ${Number(id)}`;
  refresh(); return ok();
}
