import { guidesFor, choiceDate } from '../lib/choices'
import { modelPaths, modelUpdated } from '../lib/models/types'
import type { MetadataRoute } from 'next'
import { type directory, localURL, variants } from '../lib/discovery'
import { guides } from '../lib/guides'
import { selections } from '../lib/topics'
import { categories, type Lang } from '../lib/types'

export default function sitemap(
  lang: Lang,
  tools: Awaited<ReturnType<typeof directory>>,
): MetadataRoute.Sitemap {
  const fixed = [
    '',
    '/all',
    '/weekly',
    '/collections',
    '/new',
    '/categories',
    '/rankings',
    '/guides',
    '/about',
    '/terms',
    '/privacy',
    '/submit',
  ]
  const pages: Array<{ path: string; updatedAt?: string }> = [
    ...fixed.map((path) => ({ path })),
    { path: '/alternatives', updatedAt: choiceDate },
    ...guidesFor(tools, lang).flatMap((g) =>
      [g.alt, g.vs].map((item) => ({ path: item.path, updatedAt: choiceDate })),
    ),
    ...modelPaths.map((path) => ({ path, updatedAt: modelUpdated })),
    ...selections(tools).map(({ key }) => ({ path: '/collections/' + key })),
    ...categories.map((id) => ({ path: '/categories/' + id })),
    ...guides.map((guide) => ({ path: '/guides/' + encodeURIComponent(guide.slug) })),
    ...tools.map((tool) => ({ path: '/tools/' + tool.slug, updatedAt: tool.updatedAt })),
  ]
  return pages.map(({ path, updatedAt }) => ({
    url: localURL(lang, path),
    alternates: { languages: variants(path) },
    ...(updatedAt ? { lastModified: updatedAt } : {}),
  }))
}
