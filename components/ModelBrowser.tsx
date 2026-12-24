'use client'
import Link from 'next/link'
import { useState, useRef, useLayoutEffect } from 'react'
import {
  AudioLines,
  ImageIcon,
  Clapperboard,
  Layers,
  Search,
  ChevronDown,
  X,
  ArrowUpRight,
  ArrowRight,
  CodeXml,
  Database,
  Info,
  SlidersHorizontal,
  ArrowDownWideNarrow,
  CalendarDays,
} from 'lucide-react'
import { track } from './Shell'
import { kinds, tasks, modelUpdated, type Kind, type Entry } from '@/lib/models/types'
import type { ModelText } from '@/lib/models/text'
import { parse, matchModels, queryString, defaults, type Filters } from '@/lib/models/filter'
import type { Lang } from '@/lib/types'
import s from './ModelBrowser.module.css'

const symbols = { all: Layers, image: ImageIcon, video: Clapperboard, audio: AudioLines }
const outbound = { target: '_blank', rel: 'noopener noreferrer' }

function Card({ m, t, choose }: { m: Entry; t: ModelText; choose: (task: Filters['task']) => void }) {
  const Icon = symbols[m.kind]
  const record = (link: string) =>
    track('outbound_model', { item_id: m.id, category: m.kind, link_type: link })
  const date = (
    <time dateTime={m.date}>
      <CalendarDays size={13} aria-hidden />
      {m.date}
    </time>
  )
  return (
    <article className={s.card} id={m.id} data-kind={m.kind}>
      <div className={s.identity}>
        <span aria-hidden className={s.brand} data-monogram={m.icon ? undefined : m.kind}>
          {m.icon ? (
            <img alt="" src={'/models/' + m.icon + '.png'} width="31" height="31" />
          ) : (
            m.maker.slice(0, 2).toUpperCase()
          )}
        </span>
        <div className={s.name}>
          <h2>
            <a href={m.site} {...outbound} onClick={() => record('site')}>
              {m.name}
            </a>
          </h2>
          <span>{m.maker}</span>
        </div>
        <span className={s.badge}>
          <Icon size={15} aria-hidden />
          {t[m.kind]}
        </span>
      </div>
      <p>{m.summary}</p>
      <div className={s.tags}>
        {m.tasks.map((task) => (
          <button key={task} type="button" onClick={() => choose(task)}>
            {t.taskNames[task]}
          </button>
        ))}
      </div>
      {m.license && (
        <small className={s.license}>
          {t.license} · {m.license}
        </small>
      )}
      <div className={s.links}>
        {m.source ? (
          <a
            {...outbound}
            href={m.source}
            title={t.released}
            aria-label={m.name + ' · ' + t.released + ' · ' + m.date}
            onClick={() => record('source')}
          >
            {date}
          </a>
        ) : (
          <span title={t.released}>{date}</span>
        )}
        <div>
          {m.repository && (
            <a
              {...outbound}
              href={m.repository}
              aria-label={m.name + ' · GitHub'}
              onClick={() => record('repository')}
            >
              GitHub
              <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {m.code && (
            <a
              {...outbound}
              href={m.code}
              aria-label={m.name + ' · ' + t.code}
              onClick={() => record('code')}
            >
              <CodeXml size={16} aria-hidden />
              {t.code}
            </a>
          )}
          {m.weights && (
            <a
              {...outbound}
              href={m.weights}
              aria-label={m.name + ' · ' + t.weights}
              onClick={() => record('weights')}
            >
              <Database size={14} aria-hidden />
              {t.weights}
            </a>
          )}
          <a
            className={s.visit}
            {...outbound}
            href={m.site}
            onClick={() => record('site')}
            aria-label={m.name + ' · ' + t.site}
          >
            {t.site}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  )
}

type Props = {
  lang: Lang
  kind?: Kind
  rows: Entry[]
  counts: Record<Kind | 'all', number>
  t: ModelText
  title: string
  initial: Filters
}
export default function ModelBrowser({ lang, kind, rows, counts, t, title, initial }: Props) {
  const [f, set] = useState(initial)
  const top = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const visible = matchModels(rows, f, t)
  const available = Array.from(new Set(kinds.flatMap((k) => [...tasks[k]]))).filter((task) =>
    rows.some((m) => m.tasks.includes(task)),
  )
  const filtered = !!(f.q || f.access || f.task)
  const home = '/' + lang + '/models'
  useLayoutEffect(() => {
    // Back may remount a cached server tree after popstate has already fired.
    // Native history updates can leave the server's original search params stale.
    const restore = () => {
      const params = new URLSearchParams(location.search)
      const current = parse(
        Object.fromEntries(
          [...params.keys()].map((key) => [
            key,
            params.getAll(key).length === 1 ? params.get(key)! : undefined,
          ]),
        ),
        kind,
      )
      set((previous) => (queryString(previous) === queryString(current) ? previous : current))
    }
    restore()
    const focus = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement !== input.current &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('popstate', restore)
    window.addEventListener('keydown', focus)
    return () => {
      window.removeEventListener('popstate', restore)
      window.removeEventListener('keydown', focus)
    }
  }, [kind])
  function update(patch: Partial<Filters>) {
    const next = { ...f, ...patch }
    set(next)
    const search = queryString(next, new URLSearchParams(location.search))
    history.replaceState(null, '', location.pathname + search)
    if (!('q' in patch))
      track('filter_models', {
        category: kind || 'all',
        access: next.access,
        task: next.task,
        sort: next.sort || 'picks',
      })
  }

  return (
    <div className={s.directory}>
      <div className={s.hero}>
        <img className={s.art} alt="" width="2172" height="724" src="/models.webp" fetchPriority="high" />
        <div className={s.caption}>
          <h1>{title}</h1>
          <p>{t.intro}</p>
          <form
            className={s.search}
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              input.current?.blur()
              top.current?.scrollIntoView({ block: 'start' })
              track('search_models', { category: kind || 'all', results: visible.length })
            }}
          >
            <Search size={20} aria-hidden />
            {!f.q && (
              <span className={s.placeholder} aria-hidden>
                {t.find}
              </span>
            )}
            <input
              name="q"
              type="search"
              autoComplete="off"
              ref={input}
              value={f.q}
              placeholder={t.hint}
              aria-label={t.find}
              maxLength={100}
              onChange={(e) => update({ q: e.target.value })}
            />
            {f.q ? (
              <button
                type="button"
                aria-label={t.clear}
                onClick={() => {
                  update({ q: '' })
                  input.current?.focus()
                }}
              >
                <X size={18} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
            <button type="submit" aria-label={t.find}>
              <ArrowRight size={21} />
            </button>
          </form>
        </div>
      </div>
      <div ref={top} className={s.tools}>
        <nav className={s.tabs} aria-label={t.title}>
          {(['all', ...kinds] as const).map((k) => {
            const Icon = symbols[k]
            const keep = k === 'all' || (f.task && tasks[k].some((key) => key === f.task))
            return (
              <Link
                key={k}
                href={home + (k === 'all' ? '' : '/' + k) + queryString({ ...f, task: keep ? f.task : '' })}
                aria-current={k === (kind || 'all') ? 'page' : undefined}
                prefetch={false}
                scroll={false}
              >
                <Icon size={17} aria-hidden />
                {t[k]}
                <span>{counts[k]}</span>
              </Link>
            )
          })}
        </nav>
        <div className={s.selectors}>
          <label>
            <SlidersHorizontal size={15} aria-hidden />
            <select
              aria-label={t.task}
              name="task"
              value={f.task}
              onChange={(e) => update({ task: e.target.value as Filters['task'] })}
            >
              <option value="">{t.task}</option>
              {available.map((task) => (
                <option key={task} value={task}>
                  {t.taskNames[task]}
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden />
          </label>
          <label>
            <select
              aria-label={t.access}
              name="access"
              value={f.access}
              onChange={(e) => update({ access: e.target.value as Filters['access'] })}
            >
              <option value="">{t.access}</option>
              <option value="code">{t.hasCode}</option>
              <option value="weights">{t.hasWeights}</option>
            </select>
            <ChevronDown size={15} aria-hidden />
          </label>
          <label>
            <ArrowDownWideNarrow size={15} aria-hidden />
            <select
              aria-label={t.sort}
              name="sort"
              value={f.sort}
              onChange={(e) => update({ sort: e.target.value as Filters['sort'] })}
            >
              <option value="">{t.popular}</option>
              <option value="latest">{t.recent}</option>
            </select>
            <ChevronDown size={15} aria-hidden />
          </label>
        </div>
      </div>
      {filtered && (
        <div className={s.matches} role="status">
          {t.count} · {visible.length}
          <button onClick={() => update(defaults)}>
            {t.reset}
            <X size={14} aria-hidden />
          </button>
        </div>
      )}
      {visible.length === 0 ? (
        <div className={s.empty}>
          <Search size={28} />
          <h2>{t.empty}</h2>
          <button onClick={() => update(defaults)}>{t.reset}</button>
        </div>
      ) : (
        <div className={s.grid}>
          {visible.map((m) => (
            <Card
              key={m.id}
              m={m}
              t={t}
              choose={(task) => {
                update({ task: f.task === task ? '' : task })
                top.current?.scrollIntoView({ block: 'start' })
              }}
            />
          ))}
        </div>
      )}
      <details className={s.note}>
        <summary>
          <Info size={16} aria-hidden />
          {t.about} · <time dateTime={modelUpdated}>{modelUpdated}</time>
          <ChevronDown size={15} aria-hidden />
        </summary>
        <p>{t.note}</p>
        <div>
          {[
            ['Arena · ' + t.image, 'https://arena.ai/leaderboard/image/text-to-image'],
            ['Arena · ' + t.video, 'https://arena.ai/leaderboard/video/text-to-video'],
            [
              'Artificial Analysis · ' + t.audio,
              'https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice',
            ],
            ['Hugging Face', 'https://huggingface.co/models?sort=downloads'],
          ].map(([label, href]) => (
            <a key={label} {...outbound} href={href}>
              {label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </details>
    </div>
  )
}
