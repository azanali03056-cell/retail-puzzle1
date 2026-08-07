import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/seller/'],
    },
    sitemap: 'https://luxiq.vercel.app/sitemap.xml',
  }
}
