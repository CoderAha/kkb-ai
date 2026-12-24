import { catalog } from './catalog'
import type { Tool } from './types'

// Position ties each product to one use in pick-copy. Filtering a hidden product must
// never swap the surrounding products' recommendations.
export const topicTools = {
  captions: ['whisper', 'kdenlive', 'capcut'],
  slides: ['libreoffice', 'gamma', 'canva'],
  podcast: ['audacity', 'adobe-podcast', 'descript'],
  research: ['consensus', 'elicit', 'scite'],
  coding: ['cursor', 'github-copilot', 'cline'],
  prototyping: ['excalidraw', 'figma', 'uizard'],
  graphics: ['gimp', 'inkscape', 'recraft'],
  recording: ['obs-studio', 'kdenlive', 'handbrake'],
} as const
export type Topic = keyof typeof topicTools
export const topics = Object.keys(topicTools) as Topic[]
const original = new Map(catalog.map((p) => [p.slug, p]))
type Entry = Pick<Tool, 'slug' | 'name'> & ({ website: string | undefined } | { url: string })

function matches(item: Entry) {
  const expected = original.get(item.slug)
  if (!expected || expected.name !== item.name) return false
  try {
    const actual = new URL(('website' in item ? item.website : item.url) || '')
    const wanted = new URL(expected.url)
    return (
      actual.origin === wanted.origin &&
      actual.pathname.replace(/\/+$/, '') === wanted.pathname.replace(/\/+$/, '')
    )
  } catch {
    return false
  }
}

export function selections<T extends Entry>(tools: readonly T[]) {
  const published = new Map(tools.map((t) => [t.slug, t]))
  return topics.flatMap((key) => {
    const entries = topicTools[key].flatMap((slug, position) => {
      const tool = published.get(slug)
      return tool && matches(tool) ? [{ tool, position }] : []
    })
    return entries.length >= 2 ? [{ key, entries }] : []
  })
}

export function recent<T extends { publishedAt?: string }>(tools: readonly T[]) {
  return tools
    .filter(
      (p): p is T & { publishedAt: string } => !!p.publishedAt && Number.isFinite(Date.parse(p.publishedAt)),
    )
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, 40)
}
