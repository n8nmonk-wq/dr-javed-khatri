import { neon } from '@neondatabase/serverless';
import { SEED_SERVICES, SEED_GALLERY } from './seed';

export const hasDb = () => !!process.env.DATABASE_URL;

let _sql;
export const sql = () => (_sql ||= neon(process.env.DATABASE_URL));

let ready;
export function ensure() {
  if (!hasDb()) return Promise.resolve(false);
  return (ready ||= (async () => {
    const q = sql();
    // One cheap query on warm databases; full setup only the first time.
    const done = await q`select 1 from settings where key = 'schema_v2'`.catch(() => []);
    if (done.length) return true;
    await q`create table if not exists services (slug text primary key, sort int not null default 0, visible boolean not null default true, data jsonb not null, updated_at timestamptz not null default now())`;
    await q`create table if not exists gallery (id serial primary key, url text not null, caption jsonb not null default '{}', sort int not null default 0, created_at timestamptz not null default now())`;
    await q`create table if not exists roles (id serial primary key, data jsonb not null, open boolean not null default true, sort int not null default 0, created_at timestamptz not null default now())`;
    await q`create table if not exists applications (id serial primary key, role text, name text, phone text, email text, message text, resume text, created_at timestamptz not null default now())`;
    await q`create table if not exists messages (id serial primary key, name text, phone text, message text, created_at timestamptz not null default now())`;
    await q`create table if not exists settings (key text primary key, value text)`;
    await q`alter table gallery add column if not exists thumb text`;
    const flags = Object.fromEntries((await q`select key, value from settings where key in ('seeded_services','seeded_gallery')`).map((r) => [r.key, r.value]));
    if (!flags.seeded_services) {
      for (const { slug, sort, visible, ...data } of SEED_SERVICES) {
        await q`insert into services (slug, sort, visible, data) values (${slug}, ${sort}, ${visible}, ${JSON.stringify(data)}) on conflict (slug) do nothing`;
      }
      await q`insert into settings (key, value) values ('seeded_services', '1') on conflict (key) do nothing`;
    }
    if (!flags.seeded_gallery) {
      for (const g of SEED_GALLERY) {
        await q`insert into gallery (url, caption, sort) values (${g.url}, ${JSON.stringify(g.caption)}, ${g.sort})`;
      }
      await q`insert into settings (key, value) values ('seeded_gallery', '1') on conflict (key) do nothing`;
    }
    await q`insert into settings (key, value) values ('schema_v2', '1') on conflict (key) do nothing`;
    return true;
  })().catch((e) => { ready = undefined; throw e; }));
}

const svcRow = (r) => ({ slug: r.slug, sort: r.sort, visible: r.visible, ...r.data });

export async function getServices({ all = false } = {}) {
  try {
    if (await ensure()) {
      const rows = await sql()`select * from services order by sort, slug`;
      return rows.map(svcRow).filter((s) => all || s.visible);
    }
  } catch (e) { console.error('getServices', e.message); }
  return SEED_SERVICES.filter((s) => all || s.visible);
}

export async function getService(slug) {
  const list = await getServices();
  return list.find((s) => s.slug === slug) || null;
}

export async function getGallery() {
  try {
    if (await ensure()) return await sql()`select id, url, thumb, caption, sort from gallery order by sort, id`;
  } catch (e) { console.error('getGallery', e.message); }
  return SEED_GALLERY;
}

export async function getRoles({ all = false } = {}) {
  try {
    if (await ensure()) {
      const rows = await sql()`select id, data, open, sort from roles order by sort, id`;
      return rows.map((r) => ({ id: r.id, open: r.open, sort: r.sort, ...r.data })).filter((r) => all || r.open);
    }
  } catch (e) { console.error('getRoles', e.message); }
  return [];
}

export async function getSetting(key) {
  if (!(await ensure())) return null;
  const r = await sql()`select value from settings where key = ${key}`;
  return r[0]?.value ?? null;
}

export async function setSetting(key, value) {
  await ensure();
  await sql()`insert into settings (key, value) values (${key}, ${value}) on conflict (key) do update set value = excluded.value`;
}
