import type { MetadataRoute } from 'next';
import { getAllPostMeta } from '@/lib/blog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ingporto.github.io';
  const now = new Date();

  const staticRoutes = [
    '/',
    '/es/',
    '/en/',
    '/es/portafolio/',
    '/en/portafolio/',
    '/es/blog/',
    '/en/blog/',
    '/es/cv/',
    '/en/cv/',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
  }));

  const blogRoutes = (['es', 'en'] as const).flatMap((locale) =>
    getAllPostMeta(locale).map((post) => ({
      url: `${base}/${locale}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
    }))
  );

  return [...staticRoutes, ...blogRoutes];
}
