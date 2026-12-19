import { getServices } from '@/lib/db';

const BASE = 'https://dr-javed-khatri.monkmediaone.tech';
export const revalidate = false;

export default async function sitemap() {
  const services = await getServices();
  const paths = ['/', '/about', '/services', '/gallery', '/career', '/contact', ...services.map((s) => `/services/${s.slug}`)];
  return paths.flatMap((p) => ['', '/hi', '/gu'].map((l) => ({ url: BASE + (l + (p === '/' && l ? '' : p)), changeFrequency: 'monthly' })));
}
