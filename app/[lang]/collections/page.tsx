import { locale, meta, tools, Schema, contentDate } from '@/lib/seo'
import { site } from '@/lib/ui'
import { pickText } from '@/lib/pick-text'
import { pickCopy } from '@/lib/pick-copy'
import { selections } from '@/lib/topics'
import { CollectionList, Trail } from '@/components/Collections'

type Props = { params: Promise<{ lang: string }> }
const path = '/collections'
export async function generateMetadata({ params }: Props) {
  const l = locale((await params).lang),
    t = pickText[l]
  return meta(l, path, t.pick, t.summary, true, false, contentDate(await tools()))
}
export default async function Collections({ params }: Props) {
  const lang = locale((await params).lang),
    t = pickText[lang],
    groups = selections(await tools())
  return (
    <main className="wrap inside">
      <Schema
        lang={lang}
        path={path}
        trail={[[t.collections, path]]}
        data={{
          '@type': 'CollectionPage',
          name: t.pick,
          description: t.summary,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: groups.length,
            itemListElement: groups.map(({ key }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: site + '/' + lang + path + '/' + key,
              name: pickCopy[lang][key].title,
            })),
          },
        }}
      />
      <Trail lang={lang} />
      <div className="pagehead">
        <h1>{t.pick}</h1>
        <p>{t.summary}</p>
      </div>
      <CollectionList lang={lang} groups={groups} />
    </main>
  )
}
