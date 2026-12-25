import { MetadataRoute } from 'next'

// The static export needs this spelled out.
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://egeunlu.dev'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /api/ only holds the view counter, nothing worth indexing
      disallow: '/api/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}