'use client'
import { dimensions, fields, matchesSelection, label as accessLabel } from '@/lib/access-ui'
import { allText } from '@/lib/all-text'
import { SpecDetails } from '@/components/PickFacts'
import { useRef, useState, useEffect } from 'react'
import { choicesText } from '@/lib/choice-labels'
import { modelNav } from '@/lib/models/types'
import Link from 'next/link'
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  Bookmark,
  ChevronDown,
  List,
  PenLine,
  ImageIcon,
  Clapperboard,
  AudioLines,
  Code2,
  Shapes,
  BookOpen,
  BriefcaseBusiness,
  SlidersHorizontal,
  GitCompareArrows,
  X,
  Check,
  Link2,
  Layers3,
  MousePointerClick,
} from 'lucide-react'
import { categories, prices, type Lang, type Tool, type Category } from '@/lib/types'
import { tr, names, logoPath } from '@/lib/ui'
import { matching } from '@/lib/search'
import { searchEvent, compareEvent, outboundEvent } from '@/lib/conversion-client'
import { filterUrl, readFilters, safeSearch, type Filters, type Order } from '@/lib/search-filters'
import { pickText } from '@/lib/pick-text'
import { useStore, track, tx } from './Shell'
export const icons = {
  writing: PenLine,
  image: ImageIcon,
  video: Clapperboard,
  audio: AudioLines,
  code: Code2,
  design: Shapes,
  productivity: BriefcaseBusiness,
  research: BookOpen,
}
export const score = (p: Tool) => (p.clicks || 0) + 2 * (p.saves || 0)
export function Mark({ tool: p }: { tool: Tool }) {
  const [error, set] = useState(false)
  return (
    <span className="productmark">
      {logoPath(p) && !error ? (
        <img
          width="44"
          height="44"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => set(true)}
          alt=""
          src={logoPath(p)}
        />
      ) : (
        p.name.slice(0, 1)
      )}
    </span>
  )
}
type ItemProps = { lang: Lang; tool: Tool }
export function Visit({
  lang,
  tool,
  full = false,
  comparing = false,
}: { full?: boolean; comparing?: boolean } & ItemProps) {
  const label = tr(lang)('Visit website', '访问官网', '公式サイト')
  return (
    <a
      className={full ? 'yellow' : 'icon'}
      href={tool.url}
      target="_blank"
      rel="noopener"
      referrerPolicy="origin"
      onClick={() => {
        tx(tool.slug, 'click')
        outboundEvent(comparing)
      }}
      aria-label={label + ' · ' + tool.name}
      title={label}
    >
      {full && label}
      <ArrowUpRight size={18} />
    </a>
  )
}
export function Save({ tool, lang, full = false }: { full?: boolean } & ItemProps) {
  const { save, favorites } = useStore(),
    on = favorites.includes(tool.slug),
    t = tr(lang),
    s = on ? t('Saved', '已收藏', '保存済み') : t('Save', '收藏', '保存')
  return (
    <button
      className={full ? 'minor' : 'icon save'}
      onClick={() => save(tool.slug)}
      title={s}
      aria-label={s + ' · ' + tool.name}
      aria-pressed={on}
    >
      <Bookmark size={18} fill={on ? '#ffcf30' : 'none'} />
      {full && s}
    </button>
  )
}
function Pick({ tool, lang }: ItemProps) {
  const { compare, toggle } = useStore(),
    on = compare.includes(tool.slug)
  return (
    <button
      className="icon"
      title={names(lang).compare}
      aria-label={names(lang).compare + ' · ' + tool.name}
      aria-pressed={on}
      onClick={() => toggle(tool.slug)}
    >
      {on ? <Check size={17} /> : <GitCompareArrows size={17} />}
    </button>
  )
}
export function Card({ tool: p, lang, rank }: { rank?: number } & ItemProps) {
  const n = names(lang),
    copy = p.copy[lang] || p.copy.en
  return (
    <article className="card">
      {rank && <span className="ranking">{String(rank).padStart(2, '0')}</span>}
      <div className="cardtop">
        <Mark tool={p} />
        <div className="cardtitle">
          <h3>
            <Link prefetch={false} href={'/' + lang + '/tools/' + p.slug}>
              {p.name}
            </Link>
          </h3>
          <span>{n.cat[p.category]}</span>
        </div>
        <Save lang={lang} tool={p} />
      </div>
      <p>{copy.tagline}</p>
      <div className="cardbottom">
        <span className={'price ' + p.pricing}>{n.price[p.pricing]}</span>
        {rank && (
          <span className="rankval">
            <MousePointerClick size={14} />
            {p.clicks || 0} · <Bookmark size={13} />
            {p.saves || 0}
          </span>
        )}
        <Pick lang={lang} tool={p} />
        <Visit lang={lang} tool={p} />
      </div>
    </article>
  )
}
export function DetailButtons({ lang, tool }: ItemProps) {
  const { toast } = useStore(),
    t = tr(lang)
  useEffect(() => {
    tx(tool.slug, 'view')
  }, [tool.slug])
  return (
    <div className="btns">
      <Visit lang={lang} tool={tool} full />
      <Save lang={lang} tool={tool} full />
      <Pick lang={lang} tool={tool} />
      <button
        className="icon"
        aria-label={t('Copy link', '复制链接', 'リンクをコピー')}
        title={t('Copy link', '复制链接', 'リンクをコピー')}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.origin + location.pathname)
            toast(t('Link copied', '已复制链接', 'コピーしました'))
          } catch {
            toast(location.href)
          }
        }}
      >
        <Link2 size={18} />
      </button>
    </div>
  )
}
export function CategoryList({ lang, tools }: { lang: Lang; tools: Tool[] }) {
  const n = names(lang)
  return (
    <div className="grid cats">
      {categories.map((c) => {
        const Icon = icons[c],
          items = tools.filter((p) => p.category === c)
        return (
          <Link key={c} className="category" href={'/' + lang + '/categories/' + c}>
            <Icon size={25} />
            <h2>
              {n.cat[c]} <small>{items.length}</small>
            </h2>
            <div>
              {items.slice(0, 4).map((p) => (
                <Mark key={p.slug} tool={p} />
              ))}
            </div>
            <ArrowUpRight size={20} />
          </Link>
        )
      })}
    </div>
  )
}
export function Compare({
  lang,
  tools,
  ids,
  suggestions,
  uses,
}: {
  lang: Lang
  tools: Tool[]
  ids: string[]
  suggestions?: React.ReactNode
  uses?: Record<string, string>
}) {
  const { compare, setCompared, toast } = useStore(),
    n = names(lang),
    t = tr(lang)
  const [override, set] = useState<string[] | null>(null)
  const choices = [...new Set(override || (ids.length ? ids : compare))]
  const items = choices
    .map((s) => tools.find((p) => p.slug === s))
    .filter((x): x is Tool => !!x)
    .slice(0, 3)
  const comparing = items.length >= 2
  useEffect(() => {
    if (!comparing) return
    compareEvent()
    window.addEventListener('kkb:consent', compareEvent)
    window.addEventListener('storage', compareEvent)
    return () => {
      window.removeEventListener('kkb:consent', compareEvent)
      window.removeEventListener('storage', compareEvent)
    }
  }, [comparing])
  const update = (v: string[]) => {
    set(v)
    setCompared(v)
    track('compare_tools', { item_count: v.length })
    window.history.replaceState(null, '', location.pathname + (v.length ? '?tools=' + v.join(',') : ''))
  }
  return (
    <>
      <div className="compare-controls">
        <select
          aria-label={t('Add a tool to compare', '添加对比工具', '比較するツールを追加')}
          className="minor"
          value=""
          disabled={items.length >= 3}
          onChange={(e) => update([...items.map((p) => p.slug), e.target.value])}
        >
          <option value="" disabled>
            {t('Choose up to 3 tools', '选择至多三款工具', '3件まで選択')}
          </option>
          {tools
            .filter((p) => !items.includes(p))
            .sort((a, b) => (a.alphaIndex ?? 0) - (b.alphaIndex ?? 0))
            .map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
        </select>
        {items.length > 1 && (
          <button
            className="minor"
            onClick={async () => {
              const url = location.origin + location.pathname + '?tools=' + items.map((x) => x.slug).join(',')
              try {
                await navigator.clipboard.writeText(url)
                toast(t('Comparison link copied', '已复制对比链接', '比較リンクをコピーしました'))
                track('share', {
                  content_type: 'comparison',
                  item_count: items.length,
                })
              } catch {
                toast(url)
              }
            }}
          >
            <Link2 size={16} />
            {t('Share comparison', '分享对比', '比較を共有')}
          </button>
        )}
      </div>
      <Link className="all-products" prefetch={false} href={'/' + lang + '/alternatives'}>
        {choicesText(lang).hub} <ArrowRight size={15} />
      </Link>
      {choices.length > items.length && (
        <p className="compare-notice" role="status">
          {pickText[lang].gone}
        </p>
      )}
      {items.length === 0 && (
        <section className="compare-start">
          <h2>{pickText[lang].choose}</h2>
          <p>{pickText[lang].chooseHint}</p>
          {suggestions}
        </section>
      )}
      <div className="comparegrid">
        {items.map((p) => (
          <article className="panel" key={p.slug}>
            <button
              className="icon remove"
              aria-label={t('Remove', '移除', '削除')}
              onClick={() => update(items.filter((v) => p !== v).map((v) => v.slug))}
            >
              <X size={18} />
            </button>
            <Mark tool={p} />
            <h2>
              <Link href={'/' + lang + '/tools/' + p.slug}>{p.name}</Link>
            </h2>
            <div className="comparison-labels">
              <span>{n.cat[p.category]}</span>
              <span className={'price ' + p.pricing}>{n.price[p.pricing]}</span>
            </div>
            <div className="selection-use">
              <small>{pickText[lang].best}</small>
              <h3>{uses && Object.hasOwn(uses, p.slug) ? uses[p.slug] : p.copy[lang].tagline}</h3>
            </div>
            <SpecDetails lang={lang} slug={p.slug} spec={p.selection} />
            <p>{p.copy[lang].description}</p>
            <Visit tool={p} lang={lang} full comparing={comparing} />
          </article>
        ))}
      </div>
    </>
  )
}
export default function Explorer({
  lang,
  tools,
  category,
  initial,
  shortcuts,
  choices = [],
  rank = false,
}: {
  lang: Lang
  tools: Tool[]
  category?: Category
  initial?: Filters
  shortcuts?: React.ReactNode
  choices?: { keys: string[]; alt: { title: string; path: string }; vs: { title: string; path: string } }[]
  rank?: boolean
}) {
  const n = names(lang),
    t = tr(lang),
    home = !category && !rank
  const [filters, setFilters] = useState<Filters>(
    initial ?? {
      q: '',
      cat: category || '',
      price: '',
      sort: rank ? 'top' : 'auto',
      list: rank,
    },
  )
  const { q, cat, price, list } = filters
  const term = q.trim().toLowerCase()
  const related =
    term.length >= 3 &&
    choices.find((c) =>
      c.keys.some((key) => term.includes(key.toLowerCase()) || key.toLowerCase().startsWith(term)),
    )
  const sort = filters.sort === 'auto' && !q.trim() ? 'picks' : filters.sort
  const bestMatch: Record<Lang, string> = {
    en: 'Best match',
    zh: '最匹配',
    'zh-tw': '最符合',
    ja: '関連度順',
    ko: '관련도순',
    fr: 'Pertinence',
    de: 'Relevanz',
    ru: 'По релевантности',
    es: 'Relevancia',
    pt: 'Relevância',
  }
  const [max, A] = useState(16)
  const pendingWrite = useRef<number | undefined>(undefined)
  useEffect(() => {
    const path = location.pathname
    const restore = () => {
      if (path !== location.pathname) return
      window.clearTimeout(pendingWrite.current)
      pendingWrite.current = undefined
      const url = new URL(location.href)
      const values = readFilters(url, category, rank)
      setFilters(values)
      const clean = filterUrl(url, values, category, rank)
      if (clean !== url.href) history.replaceState(null, '', clean)
    }
    restore()
    window.addEventListener('popstate', restore)
    window.addEventListener('pageshow', restore)
    return () => {
      window.clearTimeout(pendingWrite.current)
      window.removeEventListener('popstate', restore)
      window.removeEventListener('pageshow', restore)
    }
  }, [lang, category, rank, initial])
  function update(changes: Partial<Filters>, typing = false) {
    const next = { ...filters, ...changes }
    setFilters(next)
    window.clearTimeout(pendingWrite.current)
    const path = location.pathname
    const write = () => {
      pendingWrite.current = undefined
      if (path !== location.pathname) return
      const url = filterUrl(new URL(location.href), next, category, rank)
      if (url !== location.href) history.replaceState(null, '', url)
    }
    if (typing) pendingWrite.current = window.setTimeout(write, 160)
    else write()
  }
  const search = useRef<HTMLInputElement>(null),
    top = useRef<HTMLDivElement>(null)
  const ranks = t('Most popular', '最受欢迎', '人気順')
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (
        (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) &&
        document.activeElement !== search.current
      ) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])
  useEffect(() => {
    A(16)
  }, [q, sort, cat, price, filters.os, filters.kind, filters.quota, filters.offline])
  const qualify = (p: Tool) => matchesSelection(p.selection, filters)
  const clearChoices = { kind: '', os: '', quota: '', offline: '' }
  const active = fields.some((k) => filters[k])
  const filtered = matching(tools, lang, q, cat, price, sort === 'auto').filter(qualify)
  if (sort !== 'auto') {
    filtered.sort((a, b) =>
      sort === 'top'
        ? score(b) - score(a)
        : sort === 'new'
          ? (b.publishedAt || b.createdAt || '').localeCompare(a.publishedAt || a.createdAt || '')
          : sort === 'az'
            ? (a.alphaIndex ?? 0) - (b.alphaIndex ?? 0)
            : Number(!!b.featured) - Number(!!a.featured),
    )
  }
  function find(value: string, reset = false) {
    update(reset ? { ...clearChoices, q: value, cat: category || '', price: '' } : { q: value })
    if (value.trim()) {
      if (safeSearch(value)) {
        const categoryFilter = reset ? category || '' : cat
        const pricingFilter = reset ? '' : price
        const resultCount =
          value === q && !reset
            ? filtered.length
            : matching(tools, lang, value, categoryFilter, pricingFilter).filter((p) => reset || qualify(p))
                .length
        track('search', { result_count: resultCount })
        searchEvent(value, lang, categoryFilter, pricingFilter, resultCount === 0)
      }
      top.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }
  const label = t(
    'Search tools or describe a task…',
    '搜索工具名称，或输入你想完成的任务…',
    'ツール名や目的で検索…',
  )
  const form = (
    <form
      className="search"
      onSubmit={(e) => {
        e.preventDefault()
        find(q)
      }}
      role="search"
    >
      <Search size={22} />
      <input
        maxLength={96}
        ref={search}
        value={q}
        onChange={(e) => update({ q: e.target.value }, !!e.target.value)}
        onBlur={() => {
          if (pendingWrite.current !== undefined) update({ q })
        }}
        placeholder={label}
        aria-label={label}
      />
      {q ? (
        <button
          type="button"
          onClick={() => {
            find('')
            search.current?.focus()
          }}
          aria-label={t('Clear', '清空', '解除')}
          className="icon"
        >
          <X size={16} />
        </button>
      ) : (
        <kbd>/</kbd>
      )}
      <button className="searchgo" aria-label={t('Search', '搜索', '検索')}>
        <ArrowRight size={22} />
      </button>
    </form>
  )
  return (
    <>
      {home ? (
        <section className="hero">
          <img className="meadow" src="/meadow.webp" fetchPriority="high" width="2172" height="724" alt="" />
          <div className="heroCopy">
            <h1>
              {t('Find your next ', '发现好用的 ', '次に使う ')}
              <em>
                {t('tool', '工具', 'ツール')}
                <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M3 12Q88 -1 195 8"
                    stroke="#ffcb11"
                    strokeWidth="9"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
              {t('.', '。', '。')}
            </h1>
            <p>
              {t(
                'Explore {count} handpicked tools across {cats} categories.',
                '精选 {count} 款工具，涵盖 {cats} 个分类。',
                '{cats}カテゴリーから、厳選した{count}件を探そう。',
              )
                .replace('{count}', String(tools.length))
                .replace('{cats}', String(categories.length))}
            </p>
            {form}
            <div className="try">
              <b>{t('Try', '试试', '例')}</b>
              {[
                t('Transcription', '转录', '文字起こし'),
                t('Video', '视频', '動画'),
                t('Coding', '编程', '開発'),
                'Claude',
              ].map((tag) => (
                <button key={tag} onClick={() => find(tag, true)}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="smallSearch">{form}</div>
      )}
      {home && !q && !cat && !price && !active && shortcuts}
      <div className="scope" ref={top}>
        {!category && (
          <div className="chips">
            {['', ...categories].map((k) => {
              const c = k as Category,
                Icon = k ? icons[c] : Layers3
              return (
                <button
                  key={k}
                  aria-pressed={cat === k}
                  onClick={() => {
                    update({ cat: k })
                    track('select_category', { category: k || 'all' })
                  }}
                >
                  <Icon size={16} />
                  {k ? n.cat[c] : t('All tools', '全部工具', 'すべて')}
                </button>
              )
            })}
          </div>
        )}
        <div className="gridhead">
          <h2 aria-live="polite">
            {q || active || price
              ? t('Results', '搜索结果', '検索結果')
              : cat
                ? n.cat[cat as Category]
                : sort === 'picks'
                  ? t('Editor’s picks', '编辑精选', '編集部のおすすめ')
                  : sort === 'new'
                    ? t('Recently added', '最新收录', '新着')
                    : sort === 'top'
                      ? ranks
                      : 'A – Z'}{' '}
            <span>{filtered.length}</span>
          </h2>
          <div className="sorters">
            <label>
              <SlidersHorizontal size={15} />
              <span>{price ? n.price[price as keyof typeof n.price] : t('Pricing', '价格', '料金')}</span>
              <ChevronDown size={16} aria-hidden />
              <select
                aria-label={t('Pricing', '价格', '料金')}
                value={price}
                onChange={(e) => {
                  update({ price: e.target.value })
                  track('filter_pricing', { pricing: e.target.value || 'all' })
                }}
              >
                <option value="">{t('All prices', '所有价格', '料金すべて')}</option>
                {prices.map((k) => (
                  <option key={k} value={k}>
                    {n.price[k]}
                  </option>
                ))}
              </select>
            </label>
            {!rank && (
              <label>
                <span>
                  {sort === 'auto'
                    ? bestMatch[lang]
                    : sort === 'picks'
                      ? t('Featured', '推荐排序', 'おすすめ')
                      : sort === 'new'
                        ? t('Newest', '最新', '新着順')
                        : sort === 'top'
                          ? ranks
                          : 'A – Z'}
                </span>
                <ChevronDown size={16} aria-hidden />
                <select
                  value={sort}
                  onChange={(e) => update({ sort: e.target.value as Order })}
                  aria-label={t('Sort', '排序', '並び順')}
                >
                  {q.trim() && <option value="auto">{bestMatch[lang]}</option>}
                  <option value="picks">{t('Featured', '推荐排序', 'おすすめ')}</option>
                  <option value="new">{t('Newest', '最新', '新着順')}</option>
                  <option value="top">{ranks}</option>
                  <option value="az">A – Z</option>
                </select>
              </label>
            )}
            <div className="modes">
              <button
                aria-label={t('Grid', '网格', 'グリッド')}
                aria-pressed={!list}
                onClick={() => update({ list: false })}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                aria-label={t('List', '列表', 'リスト')}
                aria-pressed={list}
                onClick={() => update({ list: true })}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="spec-filters">
          {fields.map((key) => (
            <label key={key} data-active={!!filters[key]}>
              <select
                name={key}
                aria-label={accessLabel(lang, key)}
                value={filters[key] || ''}
                onChange={(e) => update({ [key]: e.target.value })}
              >
                <option value="">{accessLabel(lang, key)}</option>
                {dimensions[key].map((v) => (
                  <option key={v} value={v}>
                    {accessLabel(lang, v)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {active && (
            <button type="button" onClick={() => update({ ...clearChoices, cat: category || '', price: '' })}>
              <X size={15} />
              {t('Clear filters', '清除筛选', '絞り込みを解除')}
            </button>
          )}
        </div>
        {related && (
          <nav className="spec-filters" aria-label={choicesText(lang).hub}>
            {[related.alt, related.vs].map((x) => (
              <Link key={x.path} className="minor" prefetch={false} href={'/' + lang + x.path}>
                {x.title}
                <ArrowRight size={15} />
              </Link>
            ))}
          </nav>
        )}
        <div className={list ? 'grid list' : 'grid'}>
          {filtered.slice(0, max).map((p, i) => (
            <Card lang={lang} tool={p} key={p.slug} rank={rank ? i + 1 : undefined} />
          ))}
        </div>
        {!filtered.length ? (
          <div className="empty">
            <Search size={29} />
            <h3>{t('No matching tools', '没找到匹配的工具', '該当するツールがありません')}</h3>
            <button className="minor" onClick={() => find('', true)}>
              {t('Clear filters', '清除筛选', '絞り込みを解除')}
            </button>
            {q.trim() && (
              <Link
                className="model-search"
                href={'/' + lang + '/models?q=' + encodeURIComponent(q.trim().slice(0, 100))}
                prefetch={false}
              >
                <Search size={15} />
                {modelNav[lang]} · {q}
              </Link>
            )}
          </div>
        ) : filtered.length > max ? (
          <button
            className="more minor"
            onClick={() => {
              A(max + 16)
              track('show_more', { offset: max })
            }}
          >
            {t('Show more tools', '加载更多', 'もっと見る')}
            <ChevronDown size={16} />
          </button>
        ) : null}
        {q.trim() && (
          <Link className="all-products" href={'/' + lang + '/alternatives'} prefetch={false}>
            {choicesText(lang).hub} <ArrowRight size={15} />
          </Link>
        )}
        {home && (
          <Link className="all-products" href={'/' + lang + '/all'} prefetch={false}>
            {allText[lang].title} <ArrowRight size={15} />
          </Link>
        )}
        {home && (
          <div className="endcall">
            <h2>{t('Built a product?', '你也有产品要分享？', '製品を紹介しませんか？')}</h2>
            <Link href={'/' + lang + '/submit'} className="yellow">
              {n.submit}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
