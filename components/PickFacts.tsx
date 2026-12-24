import type { Lang } from '@/lib/types'
import { productFacts } from '@/lib/facts'
import { ArrowUpRight } from 'lucide-react'

export function PickFacts({ lang, slug }: { lang: Lang; slug: string }) {
  const facts = productFacts(lang, slug)
  if (!facts) return null
  return (
    <div className="product-facts">
      <dl>
        <div>
          <dt>{facts.access}</dt>
          <dd>{facts.kind}</dd>
        </div>
        <div>
          <dt>{facts.result}</dt>
          <dd>{facts.output}</dd>
        </div>
      </dl>
      <a href={facts.url} target="_blank" rel="noopener noreferrer">
        {facts.source} <ArrowUpRight aria-hidden size={14} />
      </a>
    </div>
  )
}

import { allowance, label, type Spec } from '@/lib/access-ui'
export function SpecDetails({ lang, slug, spec }: { lang: Lang; slug: string; spec?: Spec }) {
  if (!spec) return null
  const extra = productFacts(lang, slug)
  const values = [
    ['kind', label(lang, spec.ai ? 'ai' : 'general')],
    ['os', spec.os.map((k) => label(lang, k)).join(' · ')],
    ['offline', label(lang, spec.offline)],
    ['quota', allowance(lang, spec)],
    ['output', spec.output],
  ]
  return (
    <div className="product-facts">
      <dl>
        {values.map(([k, v]) => (
          <div key={k}>
            <dt>{label(lang, k)}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <a href={spec.source} rel="noopener noreferrer" target="_blank">
        {label(lang, 'source')} <ArrowUpRight aria-hidden size={14} />
      </a>
      {extra && spec.source !== extra.url && (
        <a href={extra.url} rel="noopener noreferrer" target="_blank">
          {extra.source} <ArrowUpRight aria-hidden size={14} />
        </a>
      )}
    </div>
  )
}
