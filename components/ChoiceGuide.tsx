import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ArrowRight, ClipboardCheck, GitCompareArrows, Info } from 'lucide-react'
import { locale, meta, tools, Schema, itemlist } from '@/lib/seo'
import { choiceDate, guidesFor, type Kind } from '@/lib/choices'
import { choicesText } from '@/lib/choice-labels'
import { names, site } from '@/lib/ui'
import { label, allowance } from '@/lib/access-ui'
import type { Tool, Lang } from '@/lib/types'
import { Mark } from './Explorer'
import s from './ChoiceGuide.module.css'

export type Params = { params: Promise<{ lang: string; slug: string }> }
async function resolve(kind: Kind, params: Params['params']) {
  const { lang, slug } = await params,
    l = locale(lang)
  const doc = guidesFor(await tools(), l).find(
    (v) => (kind === 'vs' ? v.vs : v.alt).path === '/' + kind + '/' + slug,
  )
  if (!doc) notFound()
  const isVs = kind === 'vs'
  const { path, title } = isVs ? doc.vs : doc.alt
  const intro = isVs ? doc.copy.decision : doc.copy.products[0].switch
  return { l, doc, path, title, intro, isVs }
}
export async function guideMeta(kind: Kind, params: Params['params']) {
  const { l, path, title, intro, doc, isVs } = await resolve(kind, params)
  const short = isVs
    ? doc.group
        .slice(0, 2)
        .map((x) => x.tool.name)
        .join(' vs ')
    : title
  const head = new TextEncoder().encode(title + ' | KKB.ai').length > 64 ? short : title
  return meta(l, path, head, intro, true, true, choiceDate)
}
function Logo({ p, l }: { p: Tool; l: Lang }) {
  return <Mark tool={{ ...p, copy: { en: p.copy.en, [l]: p.copy[l] } as Tool['copy'] }} />
}
function Jump({ lang, path, title }: { lang: Lang; path: string; title: string }) {
  return (
    <Link className={s.jump} prefetch={false} href={'/' + lang + path}>
      {title}
      <ArrowRight size={16} />
    </Link>
  )
}
export async function Hub({ lang: l }: { lang: Lang }) {
  const t = choicesText(l),
    guides = guidesFor(await tools(), l),
    base = '/' + l
  const items = guides.flatMap((g) => [g.alt, g.vs])
  return (
    <main className="wrap inside">
      <Schema
        lang={l}
        path="/alternatives"
        trail={[[t.hub, '/alternatives']]}
        data={{
          '@type': 'CollectionPage',
          name: t.hub,
          description: t.intro,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: items.map((x, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: x.title,
              url: site + base + x.path,
            })),
          },
        }}
      />
      <div className="pagehead">
        <h1>{t.hub}</h1>
        <p>{t.intro}</p>
      </div>
      <div className={s.grid}>
        {guides.map(({ group, copy, alt, vs }) => (
          <article className={s.box} key={alt.path}>
            <div className={s.icons}>
              {group.map(({ tool }) => (
                <Logo key={tool.slug} p={tool} l={l} />
              ))}
            </div>
            <h2>{copy.task}</h2>
            <p>{group.map((x) => x.tool.name).join(' · ')}</p>
            <Jump lang={l} {...vs} />
            <Jump lang={l} {...alt} />
          </article>
        ))}
      </div>
    </main>
  )
}
export async function ChoiceGuide({ params, kind }: Params & { kind: Kind }) {
  const { l, path, title, intro, doc, isVs } = await resolve(kind, params)
  const t = choicesText(l),
    base = '/' + l,
    n = names(l)
  const { copy, group, alt, vs } = doc
  const rows = isVs ? group.slice(0, 2) : group
  const cards = isVs ? rows : rows.slice(1)
  const other = isVs ? alt : vs
  const metrics = [
    { name: t.fit, values: rows.map((x) => x.advice.fit) },
    { name: t.rates, values: rows.map((x) => n.price[x.tool.pricing]) },
    { name: label(l, 'quota'), values: rows.map((x) => allowance(l, x.spec)) },
    { name: label(l, 'os'), values: rows.map((x) => x.spec.os.map((k) => label(l, k)).join(' · ')) },
    { name: label(l, 'offline'), values: rows.map((x) => label(l, x.spec.offline)) },
    { name: label(l, 'output'), values: rows.map((x) => x.spec.output) },
  ]
  return (
    <main className={'wrap inside ' + s.detail}>
      <Schema
        lang={l}
        path={path}
        trail={[
          [t.hub, '/alternatives'],
          [title, path],
        ]}
        data={{
          '@type': 'Article',
          headline: title,
          description: intro,
          datePublished: choiceDate,
          author: { '@id': site + '/#publisher' },
          mainEntity: itemlist(
            l,
            cards.map((x) => x.tool),
          ),
          citation: rows.map((x) => x.spec.source),
        }}
      />
      <div className={s.top}>
        <Link href={base + '/alternatives'}>{t.hub}</Link> / {copy.task}
      </div>
      <header className="pagehead">
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      <div className={s.twins}>
        {cards.map(({ tool, advice }) => (
          <article className={s.box} key={tool.slug}>
            <h2>
              <Link href={base + '/tools/' + tool.slug}>
                <Logo l={l} p={tool} />
                {tool.name}
                <ArrowRight size={16} />
              </Link>
            </h2>
            <strong>{advice.fit}</strong>
            <p>{advice.why}</p>
          </article>
        ))}
      </div>
      <h2 className={s.sub}>{t.how}</h2>
      <div className={s.frame}>
        <table className={s.table} aria-label={title}>
          <thead>
            <tr>
              <td />
              {rows.map(({ tool }) => (
                <th scope="col" key={tool.slug}>
                  <Link href={base + '/tools/' + tool.slug}>{tool.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {row.values.map((v, i) => (
                  <td key={i}>
                    <b>{rows[i].tool.name}</b>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className={s.steps}>
        <h2>
          <ClipboardCheck size={20} />
          {isVs ? t.try : t.keep.replace('@', () => group[0].tool.name)}
        </h2>
        <p>{isVs ? copy.trial : group[0].advice.why}</p>
        {!isVs && <p>{group[0].tool.copy[l].description}</p>}
        <h2>
          <Info size={20} />
          {t.risk}
        </h2>
        <p>{copy.pitfall}</p>
      </section>
      <p className={s.note}>{t.source}</p>
      <div className={s.sources}>
        {rows.map(({ tool, spec }) => (
          <a href={spec.source} key={tool.slug} target="_blank" rel="noopener noreferrer">
            {tool.name} · {label(l, 'source')} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
      <h2 className={s.sub}>{t.other}</h2>
      <div className={s.next}>
        <Jump lang={l} {...other} />
        <Link
          className={s.jump}
          prefetch={false}
          href={base + '/compare?tools=' + rows.map((x) => x.tool.slug).join(',')}
        >
          <GitCompareArrows size={16} />
          {n.compare}
        </Link>
        <Jump lang={l} path="/alternatives" title={t.hub} />
      </div>
    </main>
  )
}
