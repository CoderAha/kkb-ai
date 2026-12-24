import { PickFacts } from '@/components/PickFacts'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, GitCompareArrows, Lightbulb } from 'lucide-react'
import { locale, meta, tools, Schema, itemlist, contentDate } from '@/lib/seo'
import { names } from '@/lib/ui'
import { pickText } from '@/lib/pick-text'
import { pickCopy } from '@/lib/pick-copy'
import { selections } from '@/lib/topics'
import { Mark, Visit, Save } from '@/components/Explorer'
import { Trail, TopicIcon } from '@/components/Collections'
import { guides } from '@/lib/guides'

type Props = { params: Promise<{ lang: string; slug: string }> }
async function resolve(params: Props['params']) {
  const { lang, slug } = await params,
    l = locale(lang)
  const groups = selections(await tools()),
    i = groups.findIndex((group) => group.key === slug)
  if (i < 0) notFound()
  const group = groups[i],
    next = groups[(i + 1) % groups.length]
  return {
    l,
    group,
    path: '/collections/' + slug,
    copy: pickCopy[l][group.key],
    next: next.key !== group.key ? next.key : null,
  }
}
export async function generateMetadata({ params }: Props) {
  const { l, path, copy, group } = await resolve(params)
  return meta(l, path, copy.title, copy.summary, true, false, contentDate(group.entries.map((e) => e.tool)))
}
export default async function Collection({ params }: Props) {
  const { l, group, path, copy, next } = await resolve(params),
    t = pickText[l],
    n = names(l)
  const items = group.entries.map((e) => e.tool)
  const guide = guides.find((g) => g.tools.filter((slug) => items.some((p) => p.slug === slug)).length >= 2)
  return (
    <main className="wrap inside">
      <Schema
        lang={l}
        path={path}
        trail={[
          [t.collections, '/collections'],
          [copy.title, path],
        ]}
        data={{
          '@type': 'CollectionPage',
          name: copy.title,
          description: copy.summary,
          mainEntity: itemlist(l, items),
          dateModified: contentDate(items),
        }}
      />
      <Trail lang={l} current={copy.title} />
      <div className="topic-heading">
        <div className="pagehead">
          <h1>{copy.title}</h1>
          <p>{copy.summary}</p>
        </div>
        <Link
          className="yellow"
          prefetch={false}
          href={'/' + l + '/compare?tools=' + items.map((x) => x.slug).join(',')}
        >
          <GitCompareArrows size={17} />
          {t.compare}
        </Link>
      </div>
      <div className="selection-cards">
        {group.entries.map(({ tool: p, position }) => (
          <article className="panel selection-card" key={p.slug}>
            <div className="selection-tool">
              <Mark tool={p} />
              <h2>
                <Link href={'/' + l + '/tools/' + p.slug}>{p.name}</Link>
              </h2>
              <Save lang={l} tool={p} />
            </div>
            <div className="selection-use">
              <small>{t.best}</small>
              <h3>{copy.uses[position]}</h3>
            </div>
            <PickFacts lang={l} slug={p.slug} />
            <div className="selection-foot">
              <span className={'price ' + p.pricing}>{n.price[p.pricing]}</span>
              <Visit lang={l} tool={p} full />
            </div>
          </article>
        ))}
      </div>
      <aside className="trial">
        <Lightbulb size={24} />
        <div>
          <h2>{t.test}</h2>
          <p>{copy.check}</p>
        </div>
      </aside>
      <div className="collection-end">
        {guide && (
          <Link href={'/' + l + '/guides/' + guide.slug}>
            <span>{n.guides}</span>
            {guide.copy[l].title}
            <ArrowRight size={17} />
          </Link>
        )}
        {next && (
          <Link href={'/' + l + '/collections/' + next}>
            <TopicIcon topic={next} />
            <span>{t.next}</span>
            {pickCopy[l][next].title}
            <ArrowRight size={17} />
          </Link>
        )}
      </div>
    </main>
  )
}
