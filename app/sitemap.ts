import { selections } from '../lib/topics'
import type { MetadataRoute } from 'next'
import { directory, localURL, variants } from '../lib/discovery'
import { categories, langs } from '../lib/types'
import { guides } from '../lib/guides'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tools = await directory()
  const pages: Array<{ path: string; updatedAt?: string }> = [
    ...[
      '',
      '/collections',
      '/new',
      '/categories',
      '/rankings',
      '/guides',
      '/about',
      '/terms',
      '/privacy',
      '/submit',
    ].map((path) => ({ path })),
    ...selections(tools).map(({ key }) => ({ path: '/collections/' + key })),
    ...categories.map((id) => ({ path: '/categories/' + id })),
    ...guides.map((guide) => ({ path: '/guides/' + encodeURIComponent(guide.slug) })),
    ...tools.map((tool) => ({ path: '/tools/' + tool.slug, updatedAt: tool.updatedAt })),
  ]
  return pages.flatMap(({ path, updatedAt }) => {
    const languages = variants(path)
    return langs.map((lang) => ({
      url: localURL(lang, path),
      alternates: { languages },
      ...(updatedAt ? { lastModified: updatedAt } : {}),
    }))
  })
}
