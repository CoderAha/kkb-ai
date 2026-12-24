import Link from 'next/link'
import { ArrowRight, CalendarDays, Flame, Mail, Rss, Sparkles } from 'lucide-react'
import { locale, meta, tools, Schema, itemlist, contentDate, iso } from '@/lib/seo'
import { names } from '@/lib/ui'
import { weeklyText } from '@/lib/weekly-text'
import { demoWeekly as weeklyData } from '@/lib/weekly'
import type { Ranked } from '@/lib/weekly'
import type { Lang } from '@/lib/types'
import { WeeklySignup } from '@/components/WeeklySignup'
import s from '@/components/Weekly.module.css'

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ week?: string | string[] }>
}
const path = '/weekly'
export async function generateMetadata({ params, searchParams }: Props) {
  const l = locale((await params).lang)
  const t = weeklyText[l]
  return meta(
    l,
    path,
    t.title,
    t.intro,
    (await searchParams).week === undefined,
    false,
    contentDate(await tools()),
  )
}
function Chart({
  lang,
  items,
  dates,
  hot = false,
}: {
  lang: Lang
  items: Ranked[]
  dates: string
  hot?: boolean
}) {
  const t = weeklyText[lang]
  const title = hot ? t.hot : t.fresh
  const id = hot ? 'popular' : 'fresh'
  const Icon = hot ? Flame : Sparkles
  const day = new Intl.DateTimeFormat(iso[lang], { day: 'numeric', month: 'short', timeZone: 'UTC' })
  return (
    <section className={s.chart} id={id} aria-labelledby={id + '-title'}>
      <div className={s.chartTop}>
        <h2 id={id + '-title'}>
          <Icon strokeWidth={2} size={22} aria-hidden />
          {title}
        </h2>
        <div className={s.date}>{dates}</div>
        <p>{hot ? t.hotHint : t.freshHint}</p>
      </div>
      {items.length ? (
        <ol>
          {items.map(({ product, score }, i) => (
            <li key={product.slug}>
              <Link href={'/' + lang + '/tools/' + product.slug} prefetch={false}>
                <span className={s.index} aria-hidden>
                  {(i + 1).toString().padStart(2, '0')}
                </span>
                <span className={s.mark} aria-hidden>
                  {product.logo?.startsWith('/brands/') ? (
                    <img width="32" height="32" src={product.logo} loading="lazy" alt="" />
                  ) : (
                    Array.from(product.name)[0]
                  )}
                </span>
                <div className={s.product}>
                  <div>
                    <h3>{product.name}</h3>
                    <span className={'price ' + product.pricing}>{names(lang).price[product.pricing]}</span>
                  </div>
                  <p>{product.copy[lang].tagline}</p>
                </div>
                {hot ? (
                  <strong>
                    {score.toLocaleString(iso[lang])} {t.points}
                  </strong>
                ) : (
                  <time dateTime={product.publishedAt!.slice(0, 10)}>
                    {day.format(new Date(product.publishedAt!))}
                  </time>
                )}
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className={s.empty}>
          <Icon size={28} aria-hidden />
          <p>{hot ? t.noneHot : t.noneNew}</p>
          <Link href={'/' + lang + '/new'} prefetch={false}>
            {t.more} <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      )}
    </section>
  )
}

export default async function Weekly({ params, searchParams }: Props) {
  const l = locale((await params).lang)
  const t = weeklyText[l]
  const base = '/' + l + path
  const previous = (await searchParams).week === 'previous'
  const all = await tools()
  const { period, fresh, popular, canSubscribe, preview } = await weeklyData(all, previous)
  const date = new Intl.DateTimeFormat(iso[l], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
  const range = (from: string) => date.formatRange(new Date(from), new Date(period.through)) + ' UTC'
  const newItems = fresh.slice(0, 12),
    hotItems = popular.slice(0, 12)
  const lists = [
    { items: newItems, name: t.fresh },
    { items: hotItems, name: t.hot },
  ]
    .filter(({ items }) => items.length)
    .map(({ items, name }) => ({
      ...itemlist(
        l,
        items.map((row) => row.product),
      ),
      name,
    }))
  return (
    <main className="wrap inside">
      <Schema
        lang={l}
        path={path}
        trail={[[t.title, path]]}
        data={{
          '@type': 'CollectionPage',
          name: t.title,
          description: t.intro,
          mainEntity: lists,
          dateModified: contentDate(all),
        }}
      />
      <div className={s.heading}>
        <div className="pagehead">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <div className={s.actions}>
          <a href={'/feed.xml?lang=' + l} className="minor">
            <Rss size={16} aria-hidden /> RSS
          </a>
          {canSubscribe && (
            <a href="#subscribe" className="yellow">
              <Mail size={16} aria-hidden />
              {t.subscribe}
            </a>
          )}
        </div>
      </div>
      <div className={s.controls}>
        <nav aria-label={t.title}>
          <Link href={base} prefetch={false} aria-current={previous ? undefined : 'page'}>
            <CalendarDays size={16} aria-hidden />
            {t.now}
          </Link>
          <Link href={base + '?week=previous'} prefetch={false} aria-current={previous ? 'page' : undefined}>
            {t.prev}
          </Link>
        </nav>
        <div>
          <a href="#fresh">{t.fresh}</a>
          <a href="#popular">{t.hot}</a>
        </div>
      </div>
      <div className={s.columns}>
        <Chart lang={l} items={newItems} dates={range(period.from)} />
        <Chart lang={l} items={hotItems} dates={range(period.hotFrom)} hot />
      </div>
      <WeeklySignup lang={l} enabled={canSubscribe} preview={preview} />
    </main>
  )
}
