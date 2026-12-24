import { directory, language, localeTag, localURL, machineHeaders, toolURL, xml } from '../../lib/discovery'
import { names, site } from '../../lib/ui'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const lang = language(req) || 'en'
  const labels = names(lang)
  const self = site + '/feed.xml' + (language(req) ? '?lang=' + lang : '')
  const tools = await directory()
  tools.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
  const items = tools.slice(0, 40).map((tool) => {
    const link = xml(toolURL(lang, tool.slug))
    const text = tool.copy[lang]
    return [
      '<item>',
      '<title>' + xml(tool.name + ' — ' + text.tagline) + '</title>',
      '<link>' + link + '</link>',
      '<guid isPermaLink="true">' + link + '</guid>',
      // Feed readers may parse item descriptions as HTML after decoding the XML.
      '<description>' + xml(xml(text.description)) + '</description>',
      '<category>' + xml(labels.cat[tool.category]) + '</category>',
      tool.publishedAt?.includes('T')
        ? '<pubDate>' + new Date(tool.publishedAt).toUTCString() + '</pubDate>'
        : '',
      '</item>',
    ]
      .filter(Boolean)
      .join('\n')
  })
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '<title>KKB.ai · ' + xml(labels.title) + '</title>',
    '<link>' + xml(localURL(lang)) + '</link>',
    '<atom:link href="' + xml(self) + '" rel="self" type="application/rss+xml" />',
    '<description>' + xml(labels.summary) + '</description>',
    '<language>' + localeTag[lang] + '</language>',
    ...items,
    '</channel>',
    '</rss>',
    '',
  ].join('\n')
  return new Response(body, { headers: machineHeaders('application/rss+xml', lang) })
}
