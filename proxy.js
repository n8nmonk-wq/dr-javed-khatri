import { NextResponse } from 'next/server';
import { COOKIE, verify } from './lib/token';

const LANGS = ['hi', 'gu'];

export function proxy(req) {
  const { pathname } = req.nextUrl;
  const authed = () => !!verify(req.cookies.get(COOKIE)?.value);

  if (pathname.startsWith('/api/admin')) {
    if (pathname === '/api/admin/login') return NextResponse.next();
    return authed() ? NextResponse.next() : NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  }
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') return authed() ? NextResponse.redirect(new URL('/admin', req.url)) : NextResponse.next();
    return authed() ? NextResponse.next() : NextResponse.redirect(new URL('/admin/login', req.url));
  }
  if (pathname.startsWith('/api')) return NextResponse.next();

  const first = pathname.split('/')[1];
  if (first === 'en') {
    const u = req.nextUrl.clone(); u.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(u, 308);
  }
  if (LANGS.includes(first)) return NextResponse.next();
  const u = req.nextUrl.clone(); u.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(u);
}

export const config = {
  matcher: ['/((?!_next/|img/|favicon|site\\.js|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js|txt|xml|pdf)$).*)'],
};
