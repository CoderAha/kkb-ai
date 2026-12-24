import { langs, type Lang, type Tool } from './types'
import type { Spec } from './access-ui'
import { records } from './spec-data'
import { additions } from './user-specs'
import { productFacts } from './facts'

function reviewed(tool: Pick<Tool, 'name' | 'slug' | 'url' | 'publishedAt'>) {
  const s = Object.hasOwn(records, tool.slug)
    ? records[tool.slug]
    : Object.hasOwn(additions, tool.slug)
      ? additions[tool.slug]
      : null
  if (
    !s ||
    s.website !== tool.url ||
    s.name !== tool.name ||
    (s.publishedAt && s.publishedAt !== tool.publishedAt)
  )
    return
  return s
}
// A publisher's terms may differ from a submission. Never overwrite the author's draft.
export function editorialPricing(tool: Tool) {
  const pricing = reviewed(tool)?.pricing
  return pricing ? { ...tool, pricing } : tool
}
export function selectionFor(
  tool: Pick<Tool, 'name' | 'slug' | 'url' | 'publishedAt'>,
  lang: Lang,
): Spec | undefined {
  const s = reviewed(tool)
  if (!s) return
  const { ai, os, offline, quota, source, limit } = s
  const output = s.outputs[langs.indexOf(lang)] || productFacts(lang, tool.slug)?.output
  return output ? { ai, os, offline, quota, source, output, ...(limit ? { limit } : {}) } : undefined
}
// Do not serialize the other nine locales into directory pages.
export function clientTools(tools: Tool[], l: Lang) {
  // Browser and Node ICU versions can order the same scripts differently.
  const order = new Intl.Collator(l, { sensitivity: 'base', numeric: true })
  const sorted = [...tools].sort((a, b) => order.compare(a.name, b.name))
  const index = new Map(sorted.map((t, i) => [t.slug, i]))
  return tools.map((t) => ({
    ...t,
    alphaIndex: index.get(t.slug),
    copy: { en: t.copy.en, [l]: t.copy[l] } as Tool['copy'],
    selection: selectionFor(t, l),
  }))
}
