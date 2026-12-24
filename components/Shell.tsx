'use client'
import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react'
import { choicesText } from '@/lib/choice-labels'
import { modelNav } from '@/lib/models/types'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Globe,
  ChevronDown,
  Bookmark,
  Sun,
  Moon,
  Plus,
  Menu,
  X,
  GitCompareArrows,
  UserRound,
  ArrowUpRight,
  Check,
} from 'lucide-react'
import { langs, type Lang, type User } from '@/lib/types'

import { weeklyText } from '@/lib/weekly-text'
import { allText } from '@/lib/all-text'
import { returnPath } from '@/lib/search-filters'
import { pickText } from '@/lib/pick-text'
import { langFlag, langLabel, names, tr, repo } from '@/lib/ui'
type State = {
  user: User | null
  favorites: string[]
  save: (s: string) => void
  compare: string[]
  setCompared: (slugs: string[]) => void
  toggle: (s: string) => void
  toast: (s: string) => void
}
const Store = createContext<State>({
  user: null,
  favorites: [],
  save() {},
  compare: [],
  setCompared() {},
  toggle() {},
  toast() {},
})
export const useStore = () => useContext(Store)
// Connect your own consent-aware analytics here. The open build sends no tracking requests.
export function track(_name: string, _extras: Record<string, unknown> = {}) {}
export function tx(slug: string, type: 'view' | 'click') {
  if (process.env.NEXT_PUBLIC_KKB_HAS_API !== '1') return
  fetch('/api/event', {
    referrerPolicy: 'no-referrer',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug, type }),
    keepalive: true,
  }).catch(() => {})
}
export function Brand({ lang }: { lang: Lang }) {
  return (
    <Link className="brand" href={'/' + lang}>
      <img src="/mark.svg" width="41" height="41" alt="" />
      KKB<span>.ai</span>
    </Link>
  )
}
export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const n = names(lang),
    t = tr(lang),
    path = usePathname(),
    home = '/' + lang
  const [user, U] = useState<User | null>(null),
    [favorites, F] = useState<string[]>([]),
    [compare, C] = useState<string[]>([]),
    [msg, M] = useState(''),
    [menu, B] = useState(''),
    [dark, D] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null),
    busy = useRef(new Set<string>())
  const toast = (s: string) => {
    M(s)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => M(''), 2600)
  }
  const refresh = useCallback(() => {
    fetch('/api/me', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((x) => {
        if (x) {
          U(x.user)
          F(x.favorites)
        }
      })
      .catch(() => {})
  }, [])
  useEffect(() => {
    refresh()
    D(document.documentElement.dataset.theme === 'dark')
    try {
      const prev = JSON.parse(localStorage.kkbCompare || '[]')
      if (Array.isArray(prev)) C(prev.filter((x) => typeof x === 'string' && /^[\w-]+$/.test(x)).slice(0, 3))
    } catch {}
    window.addEventListener('kkb:refresh', refresh)
    window.addEventListener('focus', refresh)
    const quit = (e: KeyboardEvent) => {
      if (e.key === 'Escape') B('')
    }
    const close = (e: MouseEvent) => {
      // Opening the menu replaces the clicked SVG before this document listener runs.
      if (!e.composedPath().some((node) => node instanceof Element && node.classList.contains('head'))) B('')
    }
    document.addEventListener('keydown', quit)
    document.addEventListener('click', close)
    return () => {
      window.removeEventListener('kkb:refresh', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('keydown', quit)
      document.removeEventListener('click', close)
    }
  }, [refresh])
  useEffect(() => {
    B('')
  }, [path])
  const save = async (slug: string) => {
    if (!user) {
      location.href = home + '/login?next=' + encodeURIComponent(returnPath(path + location.search, lang))
      return
    }
    if (busy.current.has(slug)) return
    busy.current.add(slug)
    try {
      const res = await fetch('/api/favorite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      if (!res.ok) throw Error()
      const data = await res.json()
      F(data.favorites)
      const on = data.favorites.includes(slug)
      track(on ? 'save_tool' : 'remove_favorite', { item_id: slug })
      toast(
        on
          ? t('Saved to your collection', '已加入收藏', '保存しました')
          : t('Removed from saved', '已取消收藏', '保存を解除しました'),
      )
      if (path.endsWith('/dashboard')) window.dispatchEvent(new Event('kkb:refresh'))
    } catch {
      toast(t('Sign in and try again', '请登录后重试', '再度ログインしてください'))
    } finally {
      busy.current.delete(slug)
    }
  }
  function toggle(slug: string) {
    const a = compare.includes(slug) ? compare.filter((v) => v !== slug) : [...compare, slug]
    if (a.length > 3) {
      toast(t('Compare up to three tools', '最多同时对比三款', '比較は3件までです'))
      return
    }
    setCompared(a)
  }
  function setCompared(a: string[]) {
    C(a)
    try {
      localStorage.kkbCompare = JSON.stringify(a)
    } catch {}
  }
  function theme() {
    const d = dark ? 'light' : 'dark'
    D(!dark)
    document.documentElement.dataset.theme = d
    try {
      localStorage.kkbTheme = d
    } catch {}
  }
  const expand = (id: string) => B(menu === id ? '' : id)
  const shortNav: Partial<Record<Lang, [string, string]>> = {
    en: ['Collections', 'New'],
    'zh-tw': ['用途專題', '最新收錄'],
    ko: ['작업별 모음', '신규'],
    fr: ['Sélections', 'Nouveautés'],
    de: ['Themen', 'Neu'],
    ru: ['Подборки', 'Новинки'],
    es: ['Colecciones', 'Novedades'],
    pt: ['Coleções', 'Novidades'],
  }
  const nav = (['', 'categories', 'models', 'collections', 'new', 'rankings', 'guides'] as const).map(
    (key) => (
      <Link
        key={key}
        aria-current={
          path === home + (key ? '/' + key : '') || (key && path.startsWith(home + '/' + key + '/'))
            ? 'page'
            : undefined
        }
        href={home + (key ? '/' + key : '')}
      >
        {key === 'models'
          ? modelNav[lang]
          : key === 'collections' || key === 'new'
            ? (shortNav[lang]?.[key === 'new' ? 1 : 0] ?? pickText[lang][key])
            : key
              ? n[key]
              : n.explore}
      </Link>
    ),
  )
  const account = (
    <>
      {user ? (
        <>
          <strong>{user.email}</strong>
          <Link href={home + '/dashboard'}>{n.dashboard}</Link>
          {user.role === 'admin' && <Link href={home + '/admin'}>{n.admin}</Link>}
          <button
            onClick={async () => {
              let r = await fetch('/api/logout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
              })
              if (r.ok) location.assign(home)
            }}
          >
            {t('Sign out', '退出登录', 'ログアウト')}
          </button>
        </>
      ) : (
        <Link href={home + '/login'}>{n.login}</Link>
      )}
    </>
  )
  return (
    <Store.Provider value={{ user, favorites, save, compare, setCompared, toggle, toast }}>
      <a href="#main" className="skip">
        {t('Skip to content', '跳到内容', '本文へ')}
      </a>
      <header className="head">
        <div className="wrap bar">
          <Brand lang={lang} />
          <nav>{nav}</nav>
          <div className="actions">
            <Link
              href={home + '/dashboard?tab=saved'}
              className="icon desk"
              title={n.saved}
              aria-label={n.saved}
            >
              <Bookmark size={19} />
            </Link>
            <button
              className="icon desk"
              aria-label={t('Toggle theme', '切换深浅色', 'テーマ変更')}
              onClick={theme}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <div className="relative">
              <button
                className="lang icon"
                aria-expanded={menu === 'lang'}
                aria-label={t('Language', '语言', '言語')}
                onClick={() => expand('lang')}
              >
                <Globe />
                <b>{lang === 'zh-tw' ? '繁' : lang.toUpperCase()}</b>
                <ChevronDown size={13} />
              </button>
              {menu === 'lang' && (
                <div className="popover languages">
                  {langs.map((l) => (
                    <button
                      key={l}
                      aria-current={l === lang ? 'true' : undefined}
                      onClick={() => {
                        const next = new URL(location.href)
                        next.pathname = '/' + l + path.slice(home.length)
                        const dest = next.searchParams.get('next')
                        if (dest) {
                          const localized = returnPath(dest, lang, l)
                          if (localized) next.searchParams.set('next', localized)
                          else next.searchParams.delete('next')
                        }
                        location.href = next.href
                      }}
                    >
                      <span aria-hidden="true">{langFlag[l]}</span>
                      <span lang={l}>{langLabel[l]}</span>
                      {l === lang && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="vline desk" />
            <div className="relative desk">
              {!user ? (
                <Link className="signin" href={home + '/login'}>
                  {n.login}
                </Link>
              ) : (
                <button className="icon" onClick={() => expand('user')} aria-label={n.dashboard}>
                  <UserRound />
                </button>
              )}
              {menu === 'user' && <div className="popover">{account}</div>}
            </div>
            <Link className="yellow submit" href={home + '/submit'}>
              <Plus size={18} strokeWidth={2.4} />
              {n.submit}
            </Link>
            <button
              className="icon mobile"
              aria-label="Menu"
              aria-expanded={menu === 'nav'}
              onClick={() => expand('nav')}
            >
              {menu === 'nav' ? <X /> : <Menu />}
            </button>
            {menu === 'nav' && (
              <div className="popover mobilemenu">
                {nav}
                <Link href={home + '/dashboard?tab=saved'}>{n.saved}</Link>
                <button onClick={theme}>{t('Switch theme', '切换主题', 'テーマ変更')}</button>
                {account}
              </div>
            )}
          </div>
        </div>
      </header>
      <div id="main">{children}</div>
      <footer>
        <div className="wrap foot">
          <Brand lang={lang} />
          <small>© 2026 KKB.ai</small>
          <div>
            {(['about', 'terms', 'privacy'] as const).map((s) => (
              <Link key={s} href={home + '/' + s}>
                {n[s]}
              </Link>
            ))}
            <Link href={home + '/alternatives'} prefetch={false}>
              {choicesText(lang).hub}
            </Link>
            <Link href={home + '/models'} prefetch={false}>
              {modelNav[lang]}
            </Link>
            <Link href={home + '/all'} prefetch={false}>
              {allText[lang].title}
            </Link>
            <Link href={home + '/weekly#subscribe'} prefetch={false}>
              {weeklyText[lang].nav} · {weeklyText[lang].subscribe}
            </Link>
            <a href="https://kkb.ai" rel="noopener noreferrer" target="_blank">
              KKB.ai ↗
            </a>
            <a href={'/feed.xml?lang=' + lang} title={t('Follow new tools', '订阅新收录作品', '新着の購読')}>
              RSS
            </a>
            <a href={repo} target="_blank" rel="noopener">
              GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>
      {msg && (
        <div className="toast" role="status">
          {msg}
        </div>
      )}
      {compare.length > 0 && !path.endsWith('/compare') && (
        <div className="comparebar">
          <Link href={home + '/compare?tools=' + compare.join(',')}>
            <GitCompareArrows size={17} />
            {n.compare} ({compare.length}/3)
          </Link>
          <button aria-label={t('Clear', '清空', '解除')} onClick={() => setCompared([])}>
            <X size={16} />
          </button>
        </div>
      )}
    </Store.Provider>
  )
}
