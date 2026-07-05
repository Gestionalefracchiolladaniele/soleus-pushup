import type { MetadataRoute } from 'next';

const SITE = 'https://soleup.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ['', '/try', '/pricing', '/privacy', '/terms', '/login'].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path === '/try' ? 0.8 : 0.6,
  }));
}
