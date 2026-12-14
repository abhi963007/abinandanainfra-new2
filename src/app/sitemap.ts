import type { MetadataRoute } from 'next';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { PROPERTIES_DATA } from '@/data/saanviProjects';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://saanviproperties.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/about-us',
    '/properties',
    '/gallery',
    '/blogs',
    '/contact-us',
    '/channel-partner',
    '/disclaimer',
    '/privacy-policy',
    '/category/ongoing',
    '/category/upcoming',
    '/category/completed',
    ...PROPERTIES_DATA.map((p) => `/property/${p.slug}`),
    ...INSIGHT_ARTICLES.map((a) => `/blogs/${a.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, BASE).toString() }));
}
