// Language routing is done with rewrites (handled by Vercel's router, no function runs),
// and pages are fully static, so normal visits cost no compute and never wake the database.
const SKIP = '(?!(?:hi|gu|en)(?:/|$)|admin|api|_next|img/|site\\.js|robots\\.txt|sitemap\\.xml|favicon)';
const YEAR = 'public, max-age=31536000, immutable';

/** @type {import('next').NextConfig} */
export default {
  images: { unoptimized: true },
  poweredByHeader: false,
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/en' }, { source: `/:path(${SKIP}.*)`, destination: '/en/:path' }] };
  },
  async redirects() {
    return [{ source: '/en', destination: '/', permanent: true }, { source: '/en/:path*', destination: '/:path*', permanent: true }];
  },
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=604800' }] },
      { source: '/site.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      { source: '/_next/static/:path*', headers: [{ key: 'Cache-Control', value: YEAR }] },
    ];
  },
};
