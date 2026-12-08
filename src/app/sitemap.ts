import { MetadataRoute } from 'next';
import allSchemesData from '@/data/all-schemes.json';
import { Scheme } from '@/types/scheme';

const schemes = allSchemesData as unknown as Scheme[];

// Environment variable se dynamic URL uthayega, fallback domain ke saath
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://jankalyanseva.in';

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Core & Mandatory Policy Pages (Crucial for AdSense & Google Indexing)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  // 2. Dynamic Scheme Pages (Filter broken/empty slugs)
  const schemeRoutes: MetadataRoute.Sitemap = schemes
    .filter((scheme) => Boolean(scheme?.slug && typeof scheme.slug === 'string'))
    .map((scheme) => ({
      url: `${BASE_URL}/scheme/${scheme.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

  return [...staticRoutes, ...schemeRoutes];
}