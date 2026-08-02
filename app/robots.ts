import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/seller/'],
    },
    sitemap: 'https://retail-puzzle.vercel.app/sitemap.xml',
  }
}
