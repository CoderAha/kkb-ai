import { notFound } from 'next/navigation'
import { locale, meta, Schema } from '@/lib/seo'
import { entries, counts } from '@/lib/models/catalog'
import { kinds, modelUpdated } from '@/lib/models/types'
import { heading, modelText } from '@/lib/models/text'
import { matchModels, parse, type Query } from '@/lib/models/filter'
import ModelBrowser from '@/components/ModelBrowser'

type Props = { params: Promise<{ lang: string; kind?: string }>; searchParams: Promise<Query> }

async function read({ params, searchParams }: Props) {
  const raw = await params
  const lang = locale(raw.lang)
  const kind = kinds.find((value) => value === raw.kind)
  if (raw.kind !== undefined && !kind) notFound()
  const t = modelText(lang)
  const title = heading(t, kind)
  const path = '/models' + (kind ? '/' + kind : '')
  const rows = entries(lang, kind)
  const initial = parse(await searchParams, kind)
  const summary = kind
    ? rows
        .slice(0, 3)
        .map((m) => m.name)
        .join(' · ') +
      ' — ' +
      t.intro
    : t.intro
  return { lang, kind, t, title, path, initial, rows, summary }
}
export async function generateMetadata(props: Props) {
  const { lang, path, title, initial, summary } = await read(props)
  return meta(lang, path, title, summary, !Object.values(initial).some(Boolean), false, modelUpdated)
}
export default async function Models(props: Props) {
  const { lang, kind, path, initial, rows, title, t, summary } = await read(props)
  const visible = matchModels(rows, initial, t)
  return (
    <main className="wrap">
      <Schema
        lang={lang}
        path={path}
        trail={
          kind
            ? [
                [t.title, '/models'],
                [title, path],
              ]
            : [[title, path]]
        }
        data={{
          '@type': 'CollectionPage',
          name: title,
          description: summary,
          dateModified: modelUpdated,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: visible.length,
            itemListElement: visible.map((m, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: m.name,
              url: m.site,
              description: m.summary,
            })),
          },
        }}
      />
      <ModelBrowser
        key={path + JSON.stringify(initial)}
        lang={lang}
        kind={kind}
        rows={rows}
        counts={counts}
        initial={initial}
        t={t}
        title={title}
      />
    </main>
  )
}
