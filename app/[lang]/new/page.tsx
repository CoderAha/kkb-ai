import Link from 'next/link'
import { weeklyText } from '@/lib/weekly-text'
import { Rss } from 'lucide-react'
import { locale, meta, tools, Schema, itemlist, contentDate } from '@/lib/seo'
import { names } from '@/lib/ui'
import { pickText } from '@/lib/pick-text'
import { recent } from '@/lib/topics'
import { Card } from '@/components/Explorer'
import { DateListed } from '@/components/Collections'

type Props = { params: Promise<{ lang: string }> }
const path = '/new'
export async function generateMetadata({ params }: Props) {
  const l = locale((await params).lang),
    t = pickText[l]
  return meta(l, path, t.new, t.recentSummary, true, false, contentDate(await tools()))
}
export default async function NewTools({ params }: Props) {
  const l = locale((await params).lang),
    t = pickText[l],
    rows = recent(await tools())
  const days = [...new Set(rows.map((p) => p.publishedAt.slice(0, 10)))]
  return (
    <main className="wrap inside">
      <Schema
        lang={l}
        path={path}
        trail={[[t.new, path]]}
        data={{
          '@type': 'CollectionPage',
          name: t.new,
          description: t.recentSummary,
          mainEntity: itemlist(l, rows),
          dateModified: contentDate(rows),
        }}
      />
      <div className="topic-heading">
        <div className="pagehead">
          <h1>{t.new}</h1>
          <p>{t.recentSummary}</p>
        </div>
        <Link className="minor" href={'/' + l + '/weekly#fresh'}>
          {weeklyText[l].nav}
        </Link>
        <a href={'/feed.xml?lang=' + l} className="minor">
          <Rss size={16} />
          RSS
        </a>
      </div>
      {days.map((day) => (
        <section key={day} className="arrival-day">
          <h2>
            <DateListed lang={l} date={day} />
          </h2>
          <div className="grid">
            {rows
              .filter((p) => p.publishedAt.startsWith(day))
              .map((p) => (
                <Card key={p.slug} lang={l} tool={p} />
              ))}
          </div>
        </section>
      ))}
      <Link className="minor" href={'/' + l}>
        {names(l).explore}
      </Link>
    </main>
  )
}
