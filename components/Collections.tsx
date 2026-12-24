import { modelNav } from '@/lib/models/types'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowRight,
  GitCompareArrows,
  ChevronRight,
  Captions,
  Presentation,
  AudioLines,
  BookOpen,
  Code2,
  PenTool,
  Shapes,
  MonitorPlay,
  Boxes,
  History,
} from 'lucide-react'
import { names } from '@/lib/ui'
import type { Lang, Tool } from '@/lib/types'
import { pickText } from '@/lib/pick-text'
import { pickCopy } from '@/lib/pick-copy'
import { selections, recent, type Topic } from '@/lib/topics'
import { localeTag } from '@/lib/discovery'

const icons = {
  captions: Captions,
  slides: Presentation,
  podcast: AudioLines,
  research: BookOpen,
  coding: Code2,
  prototyping: PenTool,
  graphics: Shapes,
  recording: MonitorPlay,
}
type Selection = ReturnType<typeof selections<Tool>>[number]

export function TopicIcon({ topic }: { topic: Topic }) {
  const Icon = icons[topic]
  return (
    <span className={'topic-icon tint-' + topic}>
      <Icon size={22} aria-hidden />
    </span>
  )
}

export function Trail({ lang, current }: { lang: Lang; current?: string }) {
  const l = pickText[lang]
  return (
    <nav className="crumb">
      <Link href={'/' + lang}>{names(lang).explore}</Link>
      <span>
        <ChevronRight size={14} />
        {current ? <Link href={'/' + lang + '/collections'}>{l.collections}</Link> : <b>{l.collections}</b>}
      </span>
      {current && (
        <span>
          <ChevronRight size={14} />
          <b>{current}</b>
        </span>
      )}
    </nav>
  )
}

export function MiniMarks({ items }: { items: Tool[] }) {
  return (
    <span className="mini-marks" aria-hidden>
      {items.map((p) => (
        <span key={p.slug}>
          {p.logo?.startsWith('/brands/') ? (
            <img src={p.logo} alt="" loading="lazy" width={26} height={26} />
          ) : (
            Array.from(p.name)[0]
          )}
        </span>
      ))}
    </span>
  )
}

import { CalendarDays } from 'lucide-react'
import { weeklyText } from '@/lib/weekly-text'

export function DiscoverBar({ lang, tools }: { lang: Lang; tools: Tool[] }) {
  const latest = recent(tools),
    t = pickText[lang],
    home = '/' + lang
  const groups = selections(tools)
  return (
    <div className="task-shortcuts">
      <Link className="last-added" href={home + '/new'}>
        <History size={18} />
        <b>{t.new}</b>
        <MiniMarks items={latest.slice(0, 3)} />
        <ArrowRight size={15} />
      </Link>
      <Link className="model-shortcut" href={home + '/models'} prefetch={false}>
        <Boxes size={18} />
        <b>{modelNav[lang]}</b>
      </Link>
      <Link href={home + '/weekly'} prefetch={false}>
        <CalendarDays size={18} />
        <b>{weeklyText[lang].nav}</b>
      </Link>
      <div className="task-shortlinks">
        {groups.slice(0, 3).map(({ key }) => (
          <Link key={key} href={home + '/collections/' + key} prefetch={false}>
            <TopicIcon topic={key} />
            {pickCopy[lang][key].title}
          </Link>
        ))}
        <Link className="see-all" href={home + '/collections'}>
          {t.collections} <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}

export function CollectionList({
  lang,
  groups,
  compare = false,
}: {
  lang: Lang
  groups: Selection[]
  compare?: boolean
}) {
  const t = pickText[lang]
  return (
    <div className={'collection-list' + (compare ? ' compact' : '')}>
      {groups.map(({ key, entries }) => {
        const c = pickCopy[lang][key],
          items = entries.map((e) => e.tool)
        return (
          <article className="collection-card" key={key}>
            <div className="collection-icons">
              <TopicIcon topic={key} />
              <MiniMarks items={items} />
            </div>
            <h2>
              <Link href={'/' + lang + '/collections/' + key} prefetch={false}>
                {c.title}
                <ArrowUpRight size={18} />
              </Link>
            </h2>
            {!compare && <p>{c.summary}</p>}
            <div className="collection-linked">
              <small>{items.map((p) => p.name).join(' · ')}</small>
              <Link
                className="compare-shortcut"
                prefetch={false}
                aria-label={t.compare + ' · ' + c.title}
                href={'/' + lang + '/compare?tools=' + items.map((p) => p.slug).join(',')}
              >
                <GitCompareArrows size={16} />
                {names(lang).compare}
              </Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function InCollections({ tools, lang, tool }: { tools: Tool[]; lang: Lang; tool: Tool }) {
  const groups = selections(tools).filter((group) =>
    group.entries.some((entry) => entry.tool.slug === tool.slug),
  )
  if (!groups.length) return null
  return (
    <section className="product-topics">
      <h2>{pickText[lang].related}</h2>
      {groups.map(({ key, entries }) => (
        <Link key={key} href={'/' + lang + '/collections/' + key}>
          <TopicIcon topic={key} />
          <span>
            <b>{pickCopy[lang][key].title}</b>
            <small>{entries.map((e) => e.tool.name).join(' · ')}</small>
          </span>
          <ArrowRight size={17} />
        </Link>
      ))}
    </section>
  )
}

export function DateListed({ lang, date }: { lang: Lang; date: string }) {
  const short = date.split('T')[0]
  return (
    <time dateTime={short}>
      {new Intl.DateTimeFormat(localeTag[lang], {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(date))}
    </time>
  )
}
