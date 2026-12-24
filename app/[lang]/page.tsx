import { guidesFor } from '@/lib/choices'
import { clientTools } from '@/lib/specs'
import { initialFilters, isFiltered } from '@/lib/results'
import { DiscoverBar } from '@/components/Collections'
import { names, tr } from '@/lib/ui'
import { meta, locale, tools, Schema, itemlist, contentDate } from '@/lib/seo'
import Explorer from '@/components/Explorer'
export const dynamic = 'force-dynamic'
type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}
export async function generateMetadata({ params, searchParams }: Props) {
  const l = locale((await params).lang)
  return {
    keywords: [names(l).title, names(l).compare, names(l).guides, names(l).submit],
    ...meta(
      l,
      '',
      tr(l)('AI Tools & Software Directory', 'AI 工具与实用产品导航', 'AI ツールとソフトウェアの比較'),
      names(l).summary,
      !isFiltered(await searchParams),
      false,
      contentDate(await tools()),
    ),
  }
}
export default async function Page({ params, searchParams }: Props) {
  const lang = locale((await params).lang),
    all = await tools(),
    initial = initialFilters(await searchParams)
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
      <Explorer
        tools={clientTools(all, lang)}
        lang={lang}
        initial={initial}
        choices={guidesFor(all, lang).map(({ group, alt, vs }) => ({
          keys: group.flatMap(({ tool }) => [tool.name, tool.slug]),
          alt,
          vs,
        }))}
        shortcuts={<DiscoverBar lang={lang} tools={all} />}
      />
    </main>
  )
}
