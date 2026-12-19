export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }], sitemap: 'https://dr-javed-khatri.monkmediaone.tech/sitemap.xml' };
}
