import { names, tr } from '@/lib/ui'
import { meta, locale, tools, Schema, itemlist, contentDate } from '@/lib/seo'
import Explorer from '@/components/Explorer'
export const dynamic = 'force-dynamic'
type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ q?: string }>
}
export async function generateMetadata({ params, searchParams }: Props) {
  const l = locale((await params).lang)
  return {
    keywords: {
      zh: ['AI 工具导航', 'AI 工具对比', 'AI 工具投稿', 'AI 使用指南'],
      en: ['AI tools directory', 'compare AI tools', 'AI guides', 'submit an AI tool'],
      ja: ['AI ツール一覧', 'AI ツール比較', 'AI 活用ガイド', 'AI ツール投稿'],
    }[l],
    ...meta(
      l,
      '',
      tr(l)(
        'AI Tools Directory – Discover & Compare AI Tools',
        'AI 工具导航与实用指南',
        'AI ツール検索・比較ガイド',
      ),
      names(l).summary,
      !(await searchParams).q,
      false,
      contentDate(await tools()),
    ),
  }
}
export default async function Page({ params, searchParams }: Props) {
  const lang = locale((await params).lang),
    all = await tools(),
    q = (await searchParams).q
  return (
    <main className="wrap homepage">
      <Schema
        lang={lang}
        data={{
          '@type': 'CollectionPage',
          name: names(lang).title,
          dateModified: contentDate(all),
          description: names(lang).summary,
          mainEntity: itemlist(
            lang,
            [...all].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 16),
          ),
        }}
      />
      <Explorer tools={all} lang={lang} initial={typeof q === 'string' ? q.slice(0, 96) : ''} />
    </main>
  )
}
