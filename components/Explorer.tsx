'use client'
import { useRef, useState, useEffect } from 'react'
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
export function Visit({ lang, tool, full = false }: { full?: boolean } & ItemProps) {
  const label = tr(lang)('Visit website', '访问官网', '公式サイト')
  return (
    <a
      className={full ? 'yellow' : 'icon'}
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => tx(tool.slug, 'click')}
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
export function Compare({ lang, tools, ids }: { lang: Lang; tools: Tool[]; ids: string[] }) {
  const { compare, setCompared, toast } = useStore(),
    n = names(lang),
    t = tr(lang)
  const [override, set] = useState<string[] | null>(null)
  const choices = [...new Set(override || (ids.length ? ids : compare))]
  const items = choices
    .map((s) => tools.find((p) => p.slug === s))
    .filter((x): x is Tool => !!x)
    .slice(0, 3)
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
            <p>
              {n.cat[p.category]} · {n.price[p.pricing]}
            </p>
            <p>{p.copy[lang].description}</p>
            <Visit tool={p} lang={lang} full />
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
  initial = '',
  rank = false,
}: {
  lang: Lang
  tools: Tool[]
  category?: Category
  initial?: string
  rank?: boolean
}) {
  const n = names(lang),
    t = tr(lang),
    home = !category && !rank
  const [q, Q] = useState(initial),
    [cat, C] = useState<string>(category || ''),
    [price, P] = useState(''),
    [sort, S] = useState(rank ? 'top' : 'picks'),
    [list, L] = useState(rank),
    [max, A] = useState(16)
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
  }, [q, sort, cat, price])
  const filtered = matching(tools, lang, q, cat, price)
  filtered.sort((a, b) =>
    sort === 'top'
      ? score(b) - score(a)
      : sort === 'new'
        ? (b.createdAt || '').localeCompare(a.createdAt || '')
        : sort === 'az'
          ? a.name.localeCompare(b.name)
          : Number(!!b.featured) - Number(!!a.featured),
  )
  function find(value: string, reset = false) {
    Q(value)
    if (value.trim())
      track('search', {
        result_count:
          value === q && !reset
            ? filtered.length
            : matching(tools, lang, value, reset ? '' : cat, reset ? '' : price).length,
      })
    if (home) {
      const u = new URL(location.href)
      if (value) u.searchParams.set('q', value)
      else u.searchParams.delete('q')
      history.replaceState(null, '', u.pathname + u.search)
    }
    if (innerWidth < 760) top.current?.scrollIntoView({ behavior: 'smooth' })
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
        top.current?.scrollIntoView({ behavior: 'smooth' })
      }}
      role="search"
    >
      <Search size={22} />
      <input
        maxLength={96}
        ref={search}
        value={q}
        onChange={(e) => {
          Q(e.target.value)
          if (!e.target.value) find('')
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
                <button
                  key={tag}
                  onClick={() => {
                    C('')
                    P('')
                    find(tag, true)
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="smallSearch">{form}</div>
      )}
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
                    C(k)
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
            {q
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
              <ChevronDown size={13} />
              <select
                aria-label={t('Pricing', '价格', '料金')}
                value={price}
                onChange={(e) => {
                  P(e.target.value)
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
                  {sort === 'picks'
                    ? t('Featured', '推荐排序', 'おすすめ')
                    : sort === 'new'
                      ? t('Newest', '最新', '新着順')
                      : sort === 'top'
                        ? ranks
                        : 'A – Z'}
                </span>
                <ChevronDown size={14} />
                <select
                  value={sort}
                  onChange={(e) => S(e.target.value)}
                  aria-label={t('Sort', '排序', '並び順')}
                >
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
                onClick={() => L(false)}
              >
                <LayoutGrid size={16} />
              </button>
              <button aria-label={t('List', '列表', 'リスト')} aria-pressed={list} onClick={() => L(true)}>
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className={list ? 'grid list' : 'grid'}>
          {filtered.slice(0, max).map((p, i) => (
            <Card lang={lang} tool={p} key={p.slug} rank={rank ? i + 1 : undefined} />
          ))}
        </div>
        {!filtered.length ? (
          <div className="empty">
            <Search size={29} />
            <h3>{t('No matching tools', '没找到匹配的工具', '該当するツールがありません')}</h3>
            <button
              className="minor"
              onClick={() => {
                C(category || '')
                P('')
                find('')
              }}
            >
              {t('Clear filters', '清除筛选', '絞り込みを解除')}
            </button>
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
