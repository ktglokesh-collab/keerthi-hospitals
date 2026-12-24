import type { MetadataRoute } from 'next';

const ROUTES = [
  '',
  '/about',
  '/services',
  '/doctors',
  '/facilities',
  '/patient-info',
  '/appointments',
  '/contact',
  '/testimonials',
  '/gallery',
  '/privacy',
];

function resolveBaseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  if (process.env.URL) return process.env.URL.replace(/\/$/, '');
  return 'http://localhost:3001';
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = resolveBaseUrl();
  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/services' || route === '/appointments' ? 0.9 : 0.7,
  }));
}
