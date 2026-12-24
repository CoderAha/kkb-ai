import { productMeta } from '@/lib/product-meta'
import { guidesFor } from '@/lib/choices'
import { choicesText } from '@/lib/choice-labels'
import { initialFilters, isFiltered } from '@/lib/results'
import { SpecDetails } from '@/components/PickFacts'
import { clientTools, selectionFor } from '@/lib/specs'
import { label } from '@/lib/access-ui'
import { DateListed, InCollections } from '@/components/Collections'
import { pickText } from '@/lib/pick-text'
import { safeSearch } from '@/lib/search-filters'
import { matching } from '@/lib/search'
import type { Lang } from '@/lib/types'
function alternativesQuery(name: string, l: Lang) {
  return {
    en: name + ' alternatives',
    zh: name + ' 替代',
    'zh-tw': name + ' 替代',
    ko: name + ' 대안',
    ja: name + ' の代わり',
    de: name + ' Alternativen',
    fr: 'alternatives ' + name,
    ru: 'аналоги ' + name,
    es: 'alternativas ' + name,
    pt: 'alternativas ' + name,
  }[l]
}
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, GitCompareArrows } from 'lucide-react'
import { relatedTools } from '@/lib/search'
import { names, site, tr, repo } from '@/lib/ui'
import { locale, meta, tools, Schema, itemlist, contentDate, editorialDate } from '@/lib/seo'
import { categories } from '@/lib/types'
import { guides } from '@/lib/guides'
import Explorer, { Card, Mark, DetailButtons } from '@/components/Explorer'
type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
  params: Promise<{ lang: string; section: string; slug: string }>
}
async function resolve(params: Props['params']) {
  const { lang, section, slug } = await params
  const l = locale(lang),
    n = names(l),
    path = '/' + section + '/' + slug,
    t = tr(l)
  if (section === 'guides') {
    const guide = guides.find((x) => x.slug === slug)
    if (!guide) notFound()
    return {
      type: section,
      guide,
      title: guide.copy[l].title,
      summary: guide.copy[l].summary,
      path,
      l,
    }
  }
  if (section === 'categories') {
    const cat = categories.find((k) => k === slug)
    if (!cat) notFound()
    const title = t('{category} tools', '{category}工具', '{category}向けツール').replace(
      '{category}',
      n.cat[cat],
    )
    const subset = (await tools()).filter((p) => p.category === cat),
      eg = subset
        .slice(0, 3)
        .map((x) => x.name)
        .join(' · ')
    return {
      type: section,
      cat,
      title,
      path,
      l,
      subset,
      summary: t(
        'Compare {tools} and other tools by use case and price.',
        '按使用场景与价格比较 {tools} 等工具。',
        '{tools} などを用途と価格で比較。',
      ).replace('{tools}', () => eg),
    }
  }
  if (section === 'tools') {
    const tool = (await tools()).find((p) => p.slug === slug)
    if (!tool) notFound()
    return {
      type: section,
      tool,
      title: tool.name,
      path,
      l,
      summary: tool.copy[l].tagline + ' ' + tool.copy[l].description,
    }
  }
  notFound()
}
export async function generateMetadata({ params, searchParams }: Props) {
  const d = await resolve(params)
  const search = d.tool ? productMeta(d.tool, d.l) : { title: d.title, description: d.summary }
  return meta(
    d.l,
    d.path,
    search.title,
    search.description,
    !(d.cat && isFiltered(await searchParams)),
    !!d.guide,
    d.tool ? (d.tool.updatedAt ?? editorialDate) : contentDate(d.subset ?? []),
  )
}
export default async function Page({ params, searchParams }: Props) {
  const { tool: p, guide: g, cat, title, path, l, summary, subset } = await resolve(params),
    n = names(l),
    t = tr(l),
    base = '/' + l
  const labels = pickText[l]
  const all = await tools()
  const editorial = p && guidesFor(all, l).find((g) => g.group.some((x) => x.tool.slug === p.slug))
  const alternative =
    p &&
    [p.name, p.slug]
      .map((value) => alternativesQuery(value, l))
      .find((q) => safeSearch(q) === q && matching(all, l, q).some((item) => item.slug !== p.slug))
  const trail: [string, string][] = p
    ? [
        [n.cat[p.category], '/categories/' + p.category],
        [p.name, path],
      ]
    : g
      ? [
          [n.guides, '/guides'],
          [title, path],
        ]
      : [
          [n.categories, '/categories'],
          [title, path],
        ]
  const related = g ? g.tools.flatMap((k) => all.filter((p) => p.slug === k)) : p ? relatedTools(all, p) : []
  const info = p ? selectionFor(p, l) : undefined
  const data = p
    ? {
        '@type': 'SoftwareApplication',
        name: p.name,
        applicationCategory: n.cat[p.category],
        ...(info ? { operatingSystem: info.os.map((k) => label(l, k)).join(', ') } : {}),
        description: p.copy[l].description,
        sameAs: p.url,
        keywords: p.tags.join(', '),
        ...(p.logo ? { image: new URL(p.logo, site).href } : {}),
        ...(p.pricing === 'free' ? { isAccessibleForFree: true } : {}),
        mainEntityOfPage: site + base + path,
      }
    : g
      ? {
          '@type': 'Article',
          name: title,
          headline: title,
          datePublished: editorialDate,
          dateModified: editorialDate,
          description: summary,
          author: { '@id': site + '/#publisher' },
          image: site + '/share.png',
          articleBody: g.copy[l].steps.map((x) => x.body).join(' '),
        }
      : {
          '@type': 'CollectionPage',
          name: title,
          description: summary,
          dateModified: contentDate(subset || []),
          mainEntity: itemlist(l, subset || []),
        }
  return (
    <main className="wrap inside">
      <Schema lang={l} path={path} data={data} trail={trail} />
      <nav className="crumb">
        <Link href={base}>{n.explore}</Link>
        {trail.map(([s, u]) => (
          <span key={u}>
            <ChevronRight size={14} />
            {u === path ? <b>{s}</b> : <Link href={base + u}>{s}</Link>}
          </span>
        ))}
      </nav>
      {p ? (
        <article className="toolpage panel">
          <div className="detailtitle">
            <Mark tool={p} />
            <div>
              <h1>{title}</h1>
              <div>
                <Link href={base + '/categories/' + p.category}>{n.cat[p.category]}</Link> ·{' '}
                {n.price[p.pricing]}
                {p.publishedAt && (
                  <>
                    {' '}
                    · <DateListed date={p.publishedAt} lang={l} />
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="abouttool">
            <h2>{p.copy[l].tagline}</h2>
            <p>{p.copy[l].description}</p>
            <SpecDetails lang={l} slug={p.slug} spec={info} />
            <div className="tags">
              {p.tags.map((k) => (
                <span key={k}>{k}</span>
              ))}
            </div>
          </div>
          <DetailButtons lang={l} tool={p} />
          <p className="note">
            {t(
              'Check pricing and availability on the publisher’s website.',
              '价格与可用地区请以产品官网为准。',
              '料金・提供地域は公式サイトでご確認ください。',
            )}{' '}
            · {new URL(p.url).hostname} ·{' '}
            <a
              className="correction"
              href={
                repo +
                '/issues/new?title=' +
                encodeURIComponent(t('Listing correction', '资料纠错', '掲載情報の修正') + ' · ' + p.name) +
                '&body=' +
                encodeURIComponent(
                  site +
                    base +
                    path +
                    '\n\n' +
                    t(
                      'What should we update? Please include a public source. Keep account details private.',
                      '请说明需要修改的内容，附上公开来源。请勿填写私人账号信息。',
                      '修正点と公開情報のリンクをご記入ください。アカウント情報は公開しないでください。',
                    ),
                )
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('Suggest a correction', '反馈纠错', '修正を提案')} ↗
            </a>
          </p>
        </article>
      ) : g ? (
        <article className="prose">
          <h1>{title}</h1>
          <p>{summary}</p>
          {g.copy[l].steps.map((v, i) => (
            <section key={i}>
              <h2>
                {i + 1}. {v.heading}
              </h2>
              <p>{v.body}</p>
            </section>
          ))}
        </article>
      ) : cat ? (
        <>
          <div className="pagehead">
            <h1>{title}</h1>
            <p>{summary}</p>
          </div>
          <Explorer
            category={cat}
            lang={l}
            tools={clientTools(subset, l)}
            initial={initialFilters(await searchParams, cat)}
          />
        </>
      ) : null}
      {editorial && (
        <section className="guides related">
          {[editorial.alt, editorial.vs].map((x) => (
            <Link prefetch={false} key={x.path} href={base + x.path}>
              <span>{choicesText(l).hub}</span>
              <h3>{x.title}</h3>
              <ChevronRight />
            </Link>
          ))}
        </section>
      )}
      {p && <InCollections tool={p} tools={all} lang={l} />}
      {related.length > 0 && (
        <>
          <div className="related relatedHead">
            <h2>
              {g
                ? t('Tools in this guide', '本篇用到的工具', '使用したツール')
                : t('Tools related to {name}', '{name} 的同类工具', '{name} の関連ツール').replace(
                    '{name}',
                    () => p?.name || '',
                  )}
            </h2>
            {p && (
              <div className="related-options">
                {alternative && (
                  <Link
                    className="minor"
                    href={
                      editorial?.group[0].tool.slug === p?.slug && editorial
                        ? base + editorial.alt.path
                        : base + '?q=' + encodeURIComponent(alternative)
                    }
                  >
                    {labels.alternatives}
                  </Link>
                )}
                <Link
                  prefetch={false}
                  className="minor"
                  href={base + '/compare?tools=' + [p, ...related.slice(0, 2)].map((x) => x.slug).join(',')}
                >
                  <GitCompareArrows size={16} />
                  {t('Compare side by side', '一键对比', '並べて比較')}
                </Link>
              </div>
            )}
          </div>
          <div className="grid">
            {related.map((tool) => (
              <Card key={tool.slug} lang={l} tool={tool} />
            ))}
          </div>
        </>
      )}
      {p && guides.some((g) => g.tools.includes(p.slug)) && (
        <div className="guides related">
          {guides
            .filter((g) => g.tools.includes(p.slug))
            .map((g) => (
              <Link href={base + '/guides/' + g.slug} key={g.slug}>
                <span>{n.guides}</span>
                <h3>{g.copy[l].title}</h3>
                <ChevronRight />
              </Link>
            ))}
        </div>
      )}
    </main>
  )
}
