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
