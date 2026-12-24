import sitemap from '../_sitemap'
import { directory, language, machineHeaders, xml } from '../../lib/discovery'
import { langs } from '../../lib/types'
import { site } from '../../lib/ui'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const query = new URL(req.url).searchParams
  const lang = language(req)
  if (query.size && (query.size !== 1 || !lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
    })
  }

  // Read the same publication snapshot for the index so outages always signal a retry.
  const tools = await directory()
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>']
  if (!lang) {
    lines.push('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
    for (const code of langs) {
      lines.push('<sitemap><loc>' + xml(site + '/sitemap.xml?lang=' + code) + '</loc></sitemap>')
    }
    lines.push('</sitemapindex>', '')
    return new Response(lines.join('\n'), { headers: machineHeaders('application/xml') })
  }
  lines.push(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  )
  for (const entry of sitemap(lang, tools)) {
    lines.push('<url>', '<loc>' + xml(entry.url) + '</loc>')
    if (entry.lastModified) {
      lines.push('<lastmod>' + new Date(entry.lastModified).toISOString() + '</lastmod>')
    }
    for (const [code, href] of Object.entries(entry.alternates?.languages || {})) {
      if (href) {
        lines.push(
          '<xhtml:link rel="alternate" hreflang="' + xml(code) + '" href="' + xml(String(href)) + '"/>',
        )
      }
    }
    lines.push('</url>')
  }
  lines.push('</urlset>', '')
  return new Response(lines.join('\n'), { headers: machineHeaders('application/xml', lang) })
}
