import type { MetadataRoute } from 'next'
import { site } from '../lib/ui'

export default function robots(): MetadataRoute.Robots {
  // Search crawlers need to read the noindex directive on account page shells.
  // Account data is protected separately by authenticated, non-cacheable API routes.
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: site + '/sitemap.xml' }
}
