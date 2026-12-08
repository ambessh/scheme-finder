import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://jankalyanseva.in';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'], // API proxy routes ko crawl hone se bachata hai
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}