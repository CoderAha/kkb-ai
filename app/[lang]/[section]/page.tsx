import { clientTools } from '@/lib/specs'
import { weeklyText } from '@/lib/weekly-text'
import { initialFilters, isFiltered } from '@/lib/results'
import { CollectionList } from '@/components/Collections'
import { selections } from '@/lib/topics'
import { pickCopy } from '@/lib/pick-copy'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { names, tr, wide, studio } from '@/lib/ui'
import type { Lang } from '@/lib/types'
import { locale, meta, tools, Schema, itemlist, contentDate } from '@/lib/seo'
import { guides } from '@/lib/guides'
import Studio from '@/components/Studio'
import { Policy } from '@/components/Content'
import Explorer, { CategoryList, Compare } from '@/components/Explorer'
type Props = {
  params: Promise<{ lang: string; section: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}
async function keys(params: Props['params']) {
  const { lang, section } = await params
  if (![...studio, ...wide].some((v) => v === section)) notFound()
  return {
    l: locale(lang),
    s: section as (typeof studio)[number] | (typeof wide)[number],
  }
}
function desc(l: Lang, s: string) {
  const t = tr(l)
  return (
    (
      {
        rankings: t(
          'This frontend snapshot follows directory order.',
          '此开源版本按目录顺序展示。',
          'この公開版は掲載順で表示します。',
        ),
        guides: t(
          'Step-by-step workflows, with practical examples and checks before you publish.',
          '从一个实际任务开始，跟着示例操作，交付前逐项检查。',
          '具体的な作業の進め方を、例と確認項目で紹介します。',
        ),
        categories: t(
          'Explore the directory by the task you want to tackle.',
          '从你想完成的任务开始，按分类探索工具。',
          'やりたいことからツールを探せます。',
        ),
        compare: t(
          'Compare features, pricing models and use cases side by side.',
          '并排查看功能、价格模式和使用场景。',
          '機能、料金体系、用途を比較します。',
        ),
        submit: t(
          'Submit AI and non-AI products for free review and publication in ten languages.',
          '免费投递 AI 和非 AI 产品，人工审核通过后用十种语言发布。',
          'AI の有無を問わず無料で投稿。審査後に 10 言語で紹介します。',
        ),
        privacy: t(
          'How KKB.ai handles accounts, tool submissions and analytics.',
          '了解 KKB 如何处理账户、投稿和统计数据。',
          'アカウント・投稿・分析情報の取り扱いについて。',
        ),
        terms: t(
          'Guidelines for browsing and publishing tools on KKB.ai.',
          '浏览与发布产品的使用规则。',
          '掲載と利用のルール。',
        ),
      } as Record<string, string>
    )[s] || names(l).summary
  )
}
export async function generateMetadata({ params, searchParams }: Props) {
  const { l, s } = await keys(params)
  return meta(
    l,
    '/' + s,
    names(l)[s],
    desc(l, s),
    (s === 'submit' || wide.some((k) => k === s && k !== 'compare')) &&
      !(s === 'rankings' && isFiltered(await searchParams)),
    false,
    s === 'categories' || s === 'rankings' ? contentDate(await tools()) : undefined,
  )
}
export default async function Page({ params, searchParams }: Props) {
  const { l, s } = await keys(params),
    n = names(l),
    base = '/' + l
  if (s === 'submit')
    return (
      <>
        <Schema
          lang={l}
          path="/submit"
          trail={[[n.submit, '/submit']]}
          data={{ '@type': 'WebPage', name: n.submit, description: desc(l, s) }}
        />
        <Studio section="submit" lang={l} />
      </>
    )
  if (studio.some((k) => k === s)) return <Studio section={s as (typeof studio)[number]} lang={l} />
  const rows = ['categories', 'compare', 'rankings'].includes(s) ? await tools() : []
  const query = await searchParams,
    ids = query.tools
  const groups = s === 'compare' ? selections(rows) : []
  const selected = typeof ids === 'string' ? ids.split(',').slice(0, 3) : []
  const byRelevance = [...groups].sort(
    (a, b) =>
      b.entries.filter((x) => selected.includes(x.tool.slug)).length -
      a.entries.filter((x) => selected.includes(x.tool.slug)).length,
  )
  const uses: Record<string, string> = {}
  for (const g of byRelevance)
    for (const e of g.entries) uses[e.tool.slug] ??= pickCopy[l][g.key].uses[e.position]

  const ranked = [...rows].sort(
    (a, b) => (b.clicks || 0) + 2 * (b.saves || 0) - (a.clicks || 0) - 2 * (a.saves || 0),
  )
  return (
    <main className="wrap inside">
      <Schema
        lang={l}
        path={'/' + s}
        trail={[[n[s], '/' + s]]}
        data={{
          '@type':
            s === 'about'
              ? 'AboutPage'
              : s === 'rankings' || s === 'categories' || s === 'guides'
                ? 'CollectionPage'
                : 'WebPage',
          name: n[s],
          description: desc(l, s),
          ...(s === 'rankings' ? { mainEntity: itemlist(l, ranked.slice(0, 16)) } : {}),
        }}
      />
      <div className="pagehead">
        <h1>{n[s]}</h1>
        <p>{desc(l, s)}</p>
      </div>
      {s === 'categories' ? (
        <CategoryList lang={l} tools={clientTools(rows, l)} />
      ) : s === 'rankings' ? (
        <>
          <div className="weekly-short">
            <Link className="minor" href={'/' + l + '/weekly#fresh'}>
              {weeklyText[l].fresh}
            </Link>
            <Link className="minor" href={'/' + l + '/weekly#popular'}>
              {weeklyText[l].hot}
            </Link>
            <Link className="minor" href={'/' + l + '/weekly#subscribe'}>
              {weeklyText[l].subscribe}
            </Link>
          </div>
          <Explorer
            tools={clientTools(rows, l)}
            lang={l}
            initial={initialFilters(query, undefined, true)}
            rank
          />
        </>
      ) : s === 'compare' ? (
        <Compare
          lang={l}
          tools={clientTools(rows, l)}
          key={selected.join(',')}
          ids={selected}
          uses={uses}
          suggestions={<CollectionList lang={l} groups={groups} compare />}
        />
      ) : s === 'guides' ? (
        <div className="guides">
          {guides.map((g, i) => (
            <Link key={g.slug} href={base + '/guides/' + g.slug}>
              <span>0{i + 1}</span>
              <div>
                <h2>{g.copy[l].title}</h2>
                <p>{g.copy[l].summary}</p>
              </div>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      ) : (
        <Policy lang={l} section={s} />
      )}
    </main>
  )
}
