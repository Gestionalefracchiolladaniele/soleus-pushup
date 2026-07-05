import type { MetadataRoute } from 'next';

const SITE = 'https://soleup.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/stats', '/world', '/settings', '/onboarding', '/api/'],
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
