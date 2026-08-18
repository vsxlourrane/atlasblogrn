import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/politica-privacidade'], 
    },
    sitemap: 'https://atlasrnblog.vercel.app/sitemap.xml',
  }
}