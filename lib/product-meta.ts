import { names } from './ui'
import type { Tool, Lang } from './types'
import { selectionFor } from './specs'
import { allowance, label } from './access-ui'

// Use whole, localized phrases. Keep the product name first even when its tagline is long.
export function productMeta(t: Tool, l: Lang) {
  const n = names(l),
    spec = selectionFor(t, l),
    copy = t.copy[l]
  const category = n.cat[t.category],
    price = n.price[t.pricing]
  const use = copy.tagline.trim().replace(/[.!。！]+$/u, '')
  const size = (s: string) => new TextEncoder().encode(s + ' | KKB.ai').length
  const facts = spec
    ? [
        spec.output,
        allowance(l, spec),
        spec.os
          .slice(0, 3)
          .map((k) => label(l, k))
          .join(' / '),
      ]
    : []
  const terms = [use, [category, price].join(' · '), category, ...facts.slice(0, 1), price]
  const title = terms.map((phrase) => t.name + ' – ' + phrase).find((x) => size(x) <= 64) || t.name
  const cjk = ['zh', 'zh-tw', 'ja'].includes(l)
  const limit = cjk ? 93 : 158
  const len = (s: string) => Array.from(s).length
  const first = copy.description.split(/(?<=[。！？])|(?<=[.!?])\s/u)[0].trim()
  const lead = (use.includes(t.name) ? '' : t.name + ' · ') + use
  let description = lead + (cjk ? '。' : '.')
  if (len(description) > limit) description = t.name
  for (const fact of [first, ...facts, category, price]) {
    if (!fact || description.includes(fact) || use === fact.replace(/[.!。！]+$/u, '')) continue
    const next = description + (/[.!?。！？]$/u.test(description) ? (cjk ? '' : ' ') : ' · ') + fact
    if (len(next) <= limit) description = next
    if (len(description) > (cjk ? 56 : 124)) break
  }
  return { title, description }
}
