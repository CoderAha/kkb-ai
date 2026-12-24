import type { Lang, Tool } from './types'
import { choiceData } from './choice-data'
import { choiceTitle } from './choice-labels'
import { catalog } from './catalog'
import { selectionFor } from './specs'

export type Kind = 'alternatives' | 'vs'
export type Advice = { name: string; fit: string; why: string; switch: string }
export type ChoiceCopy = {
  task: string
  decision: string
  trial: string
  pitfall: string
  products: [Advice, Advice, Advice]
}
export type ChoiceGroup = { slugs: [string, string, string]; copy: Record<Lang, ChoiceCopy> }
export const choiceDate = '2026-12-24'
export type ChoiceEntry = Pick<Tool, 'name' | 'slug' | 'publishedAt'> &
  ({ website?: string } | { url: string })
const source = new Map(catalog.map((t) => [t.slug, t]))
export function guidesFor<T extends ChoiceEntry>(items: readonly T[], l: Lang) {
  const byId = new Map(items.map((t) => [t.slug, t]))
  return choiceData.flatMap(({ slugs, copy }) => {
    const group = slugs.flatMap((slug, i) => {
      const tool = byId.get(slug),
        expected = source.get(slug)
      if (!tool || !expected || tool.name !== copy[l].products[i].name) return []
      const url = 'url' in tool ? tool.url : tool.website
      if (url !== expected.url) return []
      const spec = selectionFor({ ...tool, url }, l)
      return spec ? [{ tool, spec, advice: copy[l].products[i] }] : []
    })
    // All three are named in the text. Hide the guide if a product is unpublished.
    if (group.length !== 3) return []
    const [a, b] = group.map((x) => x.tool.name)
    const alt = { path: '/alternatives/' + slugs[0], title: choiceTitle(l, a) }
    const vs = { path: '/vs/' + slugs[0] + '-vs-' + slugs[1], title: choiceTitle(l, a, b) }
    return [{ group, alt, vs, copy: copy[l] }]
  })
}
