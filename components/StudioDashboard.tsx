import dynamic from 'next/dynamic'
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  ChartNoAxesColumnIncreasing,
  Bookmark,
  BookmarkMinus,
  ChartNoAxesCombined,
  Clock3,
  Network,
  Download,
  Eye,
  History,
  Inbox,
  LayoutGrid,
  ListChecks,
  LogOut,
  MousePointerClick,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Radar,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { makerText } from '@/lib/maker-text'
import { categories } from '@/lib/types'
import {
  api,
  dateStr,
  downloadCSV,
  Failure,
  Load,
  Logo,
  Notice,
  Password,
  refresh,
  shortNumber,
  SubmitButton,
  useAction,
  useStudio,
  type Activity,
  type Daily,
  type Data,
  type Member,
  type Submission,
} from './StudioCommon'
import { LoginGate } from './StudioSubmission'
import { StudioRow } from './StudioRow'
import { StudioConversions } from './StudioConversions'
import { conversionText } from '@/lib/conversion-text'
import { ChannelReport, SignupSource, useSignupFilters } from './StudioChannels'
import { errorKey, type Key } from './StudioText'
import s from './Studio.module.css'

const StudioSeo = dynamic(() => import('./StudioSeo'), { loading: () => <Load /> })
const seoTitle = {
  en: 'SEO & indexing',
  zh: 'SEO 收录管理',
  'zh-tw': 'SEO 索引管理',
  ko: 'SEO 및 색인',
  ja: 'SEO・インデックス',
  fr: 'SEO et indexation',
  de: 'SEO und Indexierung',
  ru: 'SEO и индексация',
  es: 'SEO e indexación',
  pt: 'SEO e indexação',
}

type Tab =
  | 'dashboard'
  | 'audit'
  | 'all'
  | 'stats'
  | 'conversions'
  | 'channels'
  | 'seo'
  | 'users'
  | 'activity'
  | 'saved'
  | 'settings'
const memberMenu: Array<[Tab, LucideIcon]> = [
  ['dashboard', LayoutGrid],
  ['stats', ChartNoAxesCombined],
  ['saved', Bookmark],
  ['settings', Settings],
]
const adminMenu: Array<[Tab, LucideIcon]> = [
  ['audit', ListChecks],
  ['all', LayoutGrid],
  ['stats', ChartNoAxesCombined],
  ['channels', Network],
  ['conversions', ChartNoAxesColumnIncreasing],
  ['seo', Radar],
  ['users', Users],
  ['activity', History],
]
export function StudioDashboard({ admin, tab }: { admin: boolean; tab: string }) {
  const { t, href, lang } = useStudio()
  const title = (key: Tab) =>
    key === 'seo' ? seoTitle[lang] : key === 'conversions' ? conversionText(lang)('nav') : t(key)
  const menu = admin ? adminMenu : memberMenu
  const current = menu.find((x) => x[0] === tab)?.[0] || menu[0][0]
  const [data, setData] = useState<Data | null>(null)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState<Key | null>(null)
  const { busy, error, run } = useAction()
  const [updated, setUpdated] = useState(false)
  const base = href(admin ? 'admin' : 'dashboard')
  const load = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true)
      setFailed(null)
      try {
        const fresh = await api<Data>(admin ? 'admin' : 'dashboard', undefined, signal)
        if (!signal?.aborted) setData(fresh)
      } catch (reason) {
        if (!signal?.aborted) setFailed(errorKey(reason))
      } finally {
        if (!signal?.aborted) setLoading(false)
      }
    },
    [admin],
  )
  useEffect(() => {
    const abort = new AbortController()
    void load(abort.signal)
    return () => abort.abort()
  }, [load])
  useEffect(() => {
    if (!updated) return
    const timeout = setTimeout(() => setUpdated(false), 3500)
    return () => clearTimeout(timeout)
  }, [updated])
  async function afterUpdate() {
    refresh()
    setUpdated(true)
    await load()
  }
  function logout() {
    void run(async () => {
      await api('logout', {})
      refresh()
      window.location.replace(href())
    })
  }
  if (failed === 'UNAUTHORIZED') return <LoginGate />
  if (failed === 'FORBIDDEN' || (admin && data && data.user.role !== 'admin'))
    return (
      <div className={s.auth}>
        <Failure error="FORBIDDEN" />
        <a className={s.button} href={href('dashboard')}>
          {t('userDashboard')}
        </a>
      </div>
    )
  if (!data)
    return failed ? (
      <div className={s.auth}>
        <Failure error={failed} />
        <button className={s.button} onClick={() => void load()}>
          {t('retry')}
        </button>
      </div>
    ) : (
      <Load />
    )
  const { user, tools } = data
  const pending = tools.filter((tool) => tool.status === 'pending' || tool.draft?.status === 'pending')
  const canAdmin = user.role === 'admin'
  return (
    <div className={s.workspace}>
      <aside className={s.profile}>
        <div className={s.between}>
          <div className={s.account}>
            <span className={s.avatar}>{user.email[0].toUpperCase()}</span>
            <div>
              <strong>{t(admin ? 'admin' : 'userDashboard')}</strong>
              <span title={user.email}>{user.email}</span>
            </div>
          </div>
          <button className={s.crumb} onClick={logout} disabled={busy}>
            <LogOut size={15} />
            {t('signOut')}
          </button>
        </div>
        {error && <Failure error={error} />}
        <nav className={s.nav} aria-label={t(admin ? 'admin' : 'userDashboard')}>
          {menu.map(([key, Icon]) => (
            <a key={key} href={base + '?tab=' + key} aria-current={current === key ? 'page' : undefined}>
              <Icon size={17} />
              {title(key)}
              {key === 'audit' && pending.length > 0 && (
                <span className={s.badge} data-tone="wait">
                  {pending.length}
                </span>
              )}
            </a>
          ))}
          {canAdmin && (
            <a href={href(admin ? 'dashboard' : 'admin')}>
              <ShieldCheck size={17} />
              {t(admin ? 'userDashboard' : 'admin')}
            </a>
          )}
        </nav>
      </aside>
      <div className={s.content}>
        <div className={s.between}>
          <div>
            <h1>{title(current)}</h1>
            {(current === 'audit' || current === 'dashboard') && (
              <p className={s.intro}>{t(admin ? 'queueHint' : 'aboutDashboard')}</p>
            )}
          </div>
          <div className={s.actions}>
            <button
              className={s.icon}
              title={t('refresh')}
              aria-label={t('refresh')}
              onClick={() => void load()}
              disabled={loading}
            >
              <RefreshCw size={16} className={loading ? s.spinner : ''} />
            </button>
            <a href={href('submit')} className={s.button + ' ' + s.primary}>
              <Plus size={17} />
              {t('submit')}
            </a>
          </div>
        </div>
        {failed && <Failure error={failed} />}
        {(current === 'dashboard' || current === 'all' || current === 'audit') && (
          <Metrics tools={tools} queue={admin ? pending.length : undefined} />
        )}
        {admin && current === 'audit' && !data.translationConfigured && <Notice>{t('translatorOff')}</Notice>}
        {admin && current === 'audit' && !data.mailConfigured && <Notice>{t('mailOff')}</Notice>}
        {current === 'settings' && <Account data={data} />}
        {current === 'stats' && <Analytics data={data} />}
        {admin && canAdmin && current === 'activity' && <ActivityLog data={data} />}
        {admin && canAdmin && current === 'conversions' && <StudioConversions snapshot={data} />}
        {admin && canAdmin && current === 'channels' && <ChannelReport rows={data.channels || []} />}
        {admin && canAdmin && current === 'seo' && <StudioSeo snapshot={data} />}
        {admin && canAdmin && current === 'users' && (
          <UserList users={data.users || []} afterUpdate={afterUpdate} />
        )}
        {current === 'saved' && <Saved data={data} afterUpdate={afterUpdate} />}
        {(current === 'dashboard' || current === 'all' || current === 'audit') && (
          <ToolList
            admin={admin}
            audit={current === 'audit'}
            tools={current === 'audit' ? pending : tools}
            afterUpdate={afterUpdate}
          />
        )}
        {updated && !failed && (
          <div role="status" className={s.toast}>
            {t('changesSaved')}
          </div>
        )}
      </div>
    </div>
  )
}
function Account({ data }: { data: Data }) {
  const { t, href } = useStudio()
  const { busy, error, run, setError } = useAction()
  function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const password = form.get('password')
    if (password !== form.get('confirmPassword')) {
      setError('mismatch')
      return
    }
    void run(async () => {
      await api('password', { currentPassword: form.get('currentPassword'), password })
      refresh()
      window.location.replace(href('login') + '?updated=1')
    })
  }
  return (
    <>
      <div className={s.sheet}>
        <h2>{t('account')}</h2>
        <div className={s.between}>
          <strong>{data.user.email}</strong>
          <div className={s.chips}>
            <span className={s.badge}>{t(data.user.role === 'admin' ? 'admin' : 'member')}</span>
            <span className={s.badge} data-tone={data.user.verified ? 'ok' : 'wait'}>
              {t(data.user.verified ? 'verifiedLabel' : 'unverified')}
            </span>
          </div>
        </div>
        {data.mailConfigured && !data.user.verified && (
          <a className={s.link} href={href('verify')}>
            {t('resend')}
          </a>
        )}
      </div>
      {data.user.role !== 'admin' && (
        <form className={s.sheet} onSubmit={changePassword}>
          <div>
            <h2>{t('changePassword')}</h2>
            <p className={s.intro}>{t('signOutHint')}</p>
          </div>
          <input type="hidden" name="username" value={data.user.email} autoComplete="username" />
          <Password name="currentPassword" title="currentPassword" />
          <div className={s.formColumns}>
            <Password name="password" title="newPassword" hint />
            <Password name="confirmPassword" title="confirmPassword" />
          </div>
          <Failure error={error} />
          <div>
            <SubmitButton busy={busy} label="changePassword" />
          </div>
        </form>
      )}
    </>
  )
}
function Empty({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: Key
  subtitle?: Key
  icon: LucideIcon
  children?: ReactNode
}) {
  const { t } = useStudio()
  return (
    <section className={s.empty}>
      <div className={s.emptyIcon}>
        <Icon size={22} />
      </div>
      <h3>{t(title)}</h3>
      {subtitle && <p>{t(subtitle)}</p>}
      {children}
    </section>
  )
}
function Saved({ data, afterUpdate }: { data: Data; afterUpdate: () => Promise<void> }) {
  const { t, lang, href } = useStudio()
  const { busy, error, run } = useAction()
  if (!data.saved.length)
    return (
      <Empty title="noSaved" subtitle="saveHint" icon={Bookmark}>
        <a className={s.button} href={href()}>
          {t('browse')}
        </a>
      </Empty>
    )
  return (
    <>
      <Failure error={error} />
      <div className={s.cards}>
        {data.saved.map((tool) => (
          <article className={s.row} key={tool.slug}>
            <div className={s.identifier}>
              <Logo {...tool} />
              <div>
                <h3>
                  <a href={href('tools/' + tool.slug)}>{tool.name}</a>
                </h3>
                <small>
                  {t(tool.category)} · {t(tool.pricing)}
                </small>
              </div>
            </div>
            <p>{tool.copy[lang].tagline}</p>
            <div className={s.between}>
              <a className={s.link} href={href('tools/' + tool.slug)}>
                {t('view')}
              </a>
              <button
                className={s.icon}
                disabled={busy}
                title={t('unsave')}
                aria-label={t('unsave') + ' ' + tool.name}
                onClick={() =>
                  void run(async () => {
                    await api('favorite', { slug: tool.slug })
                    await afterUpdate()
                  })
                }
              >
                <BookmarkMinus size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
function Metrics({
  tools,
  queue,
  analytics = false,
}: {
  tools: Submission[]
  queue?: number
  analytics?: boolean
}) {
  const { lang, t } = useStudio()
  const sum = (key: 'views' | 'clicks' | 'saves') => tools.reduce((acc, tool) => acc + (tool[key] || 0), 0)
  const views = sum('views'),
    clicks = sum('clicks')
  const metrics: Array<[Key, LucideIcon, number | string]> = [
    ...(analytics
      ? []
      : [
          [
            queue === undefined ? 'tools' : 'audit',
            queue === undefined ? LayoutGrid : Clock3,
            queue ?? tools.length,
          ] as [Key, LucideIcon, number],
        ]),
    ['views', Eye, views],
    ['clicks', MousePointerClick, clicks],
    ['saves', Bookmark, sum('saves')],
  ]
  return (
    <div className={analytics ? s.metrics + ' ' + s.traffic : s.metrics}>
      {metrics.map(([label, Icon, value]) => (
        <div className={s.metric} key={label}>
          <span>
            <Icon size={16} />
            {t(label)}
          </span>
          <strong>{typeof value === 'number' ? shortNumber(value, lang) : value}</strong>
        </div>
      ))}
    </div>
  )
}
function Analytics({ data }: { data: Data }) {
  const { lang, t } = useStudio()
  const [selected, setSelected] = useState('')
  const [expanded, setExpanded] = useState(false)
  const tool = data.tools.find((item) => item.slug === selected)
  const points = tool?.daily || data.daily
  const daily = points.slice().reverse()
  const max = Math.max(1, ...daily.map((item) => item.views))
  const tools = tool ? [tool] : data.tools
  if (!data.tools.length) return <Empty title="noTools" icon={ChartNoAxesCombined} />
  return (
    <>
      <div className={s.between}>
        <h2>{t('lifetime')}</h2>
        <div className={s.filter}>
          <select
            className={s.input}
            aria-label={t('byTool')}
            value={tool?.slug || ''}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">{t('viewAll')}</option>
            {data.tools.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Metrics tools={tools} analytics />
      <small>{makerText[lang].counts}</small>
      <div className={s.between}>
        <div>
          <h2>{t('history')}</h2>
          <small>{t('days')}</small>
        </div>
        <button
          type="button"
          title={t('csvHint')}
          className={s.button}
          onClick={() =>
            downloadReport(points, tool?.name || t('viewAll'), tool?.slug || 'all', [
              t('day') + ' (UTC)',
              t('name'),
              'Slug',
              t('views'),
              t('clicks'),
            ])
          }
        >
          <Download size={16} />
          {t('exportCSV')}
        </button>
      </div>
      <TrafficChart key={tool?.slug || 'all-tools'} points={points} />
      <h3>{t('dayDetail')}</h3>
      <div className={s.table} role="table" aria-label={t('history')}>
        <div role="row">
          {(['day', 'views', 'clicks'] as const).map((key) => (
            <span role="columnheader" key={key}>
              {t(key)}
            </span>
          ))}
        </div>
        {daily.slice(0, expanded ? 30 : 7).map((day) => (
          <div role="row" key={day.date}>
            <span role="cell">{dateStr(day.date, lang)}</span>
            <span role="cell">
              {shortNumber(day.views, lang)}
              <span className={s.bar}>
                <span style={{ width: (day.views / max) * 100 + '%' }} />
              </span>
            </span>
            <span role="cell">{shortNumber(day.clicks, lang)}</span>
          </div>
        ))}
      </div>
      {daily.length > 7 && (
        <div>
          <button className={s.button} onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
            {t(expanded ? 'collapse' : 'more')}
          </button>
        </div>
      )}
    </>
  )
}
function SearchBox({ query, change, label }: { query: string; change: (v: string) => void; label: Key }) {
  const { t } = useStudio()
  return (
    <label className={s.search}>
      <Search size={16} />
      <input
        className={s.input}
        value={query}
        type="search"
        aria-label={t(label)}
        placeholder={t(label)}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
function ToolList({
  admin,
  audit,
  tools,
  afterUpdate,
}: {
  admin: boolean
  audit: boolean
  tools: Submission[]
  afterUpdate: () => Promise<void>
}) {
  const { t, href } = useStudio()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [limit, setLimit] = useState(12)
  const results = tools.filter(
    (tool) =>
      (!category || tool.category === category || tool.draft?.category === category) &&
      (!status ||
        tool.status === status ||
        tool.draft?.status === status ||
        (status === 'failed' && (tool.translation === 'failed' || tool.draft?.translation === 'failed'))) &&
      [
        tool.name,
        tool.url,
        tool.owner,
        ...tool.tags,
        tool.draft?.name,
        tool.draft?.url,
        ...(tool.draft?.tags || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  if (!tools.length)
    return audit ? (
      <Empty title="emptyQueue" subtitle="emptyQueueText" icon={Inbox} />
    ) : (
      <Empty title="noTools" icon={LayoutGrid}>
        <a href={href('submit')} className={s.button}>
          {t('submit')}
        </a>
      </Empty>
    )
  return (
    <>
      <div className={s.filter}>
        <SearchBox query={query} change={setQuery} label="search" />
        {!audit && (
          <select
            className={s.input}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label={t('allStatuses')}
          >
            <option value="">{t('allStatuses')}</option>
            {(['pending', 'published', 'rejected', 'hidden', 'failed'] as const).map((v) => (
              <option value={v} key={v}>
                {t(v)}
              </option>
            ))}
          </select>
        )}
        <select
          className={s.input}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={t('allCategories')}
        >
          <option value="">{t('allCategories')}</option>
          {categories.map((v) => (
            <option value={v} key={v}>
              {t(v)}
            </option>
          ))}
        </select>
      </div>
      {results.length === 0 && (
        <Empty title="noResults" icon={Search}>
          <button
            className={s.button}
            onClick={() => {
              setQuery('')
              setStatus('')
              setCategory('')
            }}
          >
            {t('clear')}
          </button>
        </Empty>
      )}
      <div className={s.stack}>
        {results.slice(0, limit).map((tool) => (
          <StudioRow
            key={tool.slug + '-' + tool.revision}
            tool={tool}
            admin={admin}
            audit={audit}
            afterUpdate={afterUpdate}
          />
        ))}
      </div>
      {results.length > limit && (
        <button type="button" className={s.button} onClick={() => setLimit(limit + 12)}>
          {t('more')} ({results.length - limit})
        </button>
      )}
    </>
  )
}
function UserList({ users, afterUpdate }: { users: Member[]; afterUpdate: () => Promise<void> }) {
  const { t, lang } = useStudio()
  const [query, setQuery] = useState('')
  const [confirm, setConfirm] = useState<string | null>(null)
  const [limit, setLimit] = useState(20)
  const { error, busy, run } = useAction()
  const joined = new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const { filtered, controls, reset } = useSignupFilters(users, () => {
    setLimit(20)
    setConfirm(null)
  })
  const results = filtered.filter((user) => user.email.toLowerCase().includes(query.trim().toLowerCase()))
  function moderate(user: Member) {
    if (!user.blocked && confirm !== user.id) {
      setConfirm(user.id)
      return
    }
    void run(async () => {
      await api('moderate', { userId: user.id, blocked: !user.blocked })
      setConfirm(null)
      await afterUpdate()
    })
  }
  return (
    <div className={s.stack}>
      <div className={s.between}>
        <SearchBox label="userSearch" query={query} change={setQuery} />
        <small>
          {results.length} / {users.length}
        </small>
      </div>
      {controls}
      <Failure error={error} />
      {!results.length && (
        <Empty title="noResults" icon={Users}>
          <button
            className={s.button}
            onClick={() => {
              setQuery('')
              reset()
            }}
          >
            {t('clear')}
          </button>
        </Empty>
      )}
      {results.slice(0, limit).map((user) => (
        <section key={user.id} className={s.row}>
          <div className={s.between}>
            <div>
              <strong>{user.email}</strong>
              <div>
                <time dateTime={user.createdAt}>{joined.format(new Date(user.createdAt))} · UTC</time>
              </div>
            </div>
            <div className={s.chips}>
              {user.role === 'admin' && <span className={s.badge}>{t('admin')}</span>}
              <span className={s.badge} data-tone={user.blocked ? 'bad' : user.verified ? 'ok' : 'wait'}>
                {t(user.blocked ? 'blocked' : user.verified ? 'verifiedLabel' : 'unverified')}
              </span>
              {user.role !== 'admin' && confirm !== user.id && (
                <button className={s.button} disabled={busy} onClick={() => moderate(user)}>
                  {t(user.blocked ? 'unblock' : 'block')}
                </button>
              )}
            </div>
          </div>
          {user.role !== 'admin' && <SignupSource attribution={user.attribution} />}
          {confirm === user.id && (
            <div className={s.actions}>
              <strong>{t('confirmBlock')}</strong>
              <button disabled={busy} className={s.button + ' ' + s.danger} onClick={() => moderate(user)}>
                {t('confirm')}
              </button>
              <button className={s.button} onClick={() => setConfirm(null)}>
                {t('cancel')}
              </button>
            </div>
          )}
        </section>
      ))}
      {results.length > limit && (
        <button className={s.button} onClick={() => setLimit(limit + 20)}>
          {t('more')}
        </button>
      )}
    </div>
  )
}

function downloadReport(points: Daily[], name: string, slug: string, headers: string[]) {
  const rows = points.map(({ date, views, clicks }) => [date, name, slug, views, clicks])
  downloadCSV(slug + '-' + points[0].date + '-' + points[points.length - 1].date, headers, rows)
}

function TrafficChart({ points }: { points: Daily[] }) {
  const { lang, t } = useStudio()
  const [cursor, setCursor] = useState(points.length - 1)
  if (!points.length) return null
  const last = points.length - 1
  const index = Math.max(0, Math.min(cursor, last))
  const current = points[index]
  const max = Math.max(...points.flatMap((d) => [d.views, d.clicks]))
  const unit = 10 ** Math.max(0, Math.floor(Math.log10(max || 1)) - 1)
  const step = Math.max(1, Math.ceil(max / 4 / unit) * unit)
  const top = step * 4
  const x = (i: number) => (i / Math.max(last, 1)) * 100
  const y = (amount: number) => 100 - (100 * amount) / top
  const line = (key: 'views' | 'clicks') => points.map((d, i) => x(i) + ',' + y(d[key])).join(' ')
  const series = ['views', 'clicks'] as const
  const tick = new Intl.DateTimeFormat(lang, { month: 'numeric', day: 'numeric', timeZone: 'UTC' })
  const readable = dateStr(current.date, lang)
  return (
    <section className={s.chartCard} aria-label={t('history')}>
      <div className={s.chartLegend}>
        {series.map((key) => (
          <span key={key} className={s.series} data-series={key}>
            {t(key)}{' '}
            <strong>
              {shortNumber(
                points.reduce((n, p) => n + p[key], 0),
                lang,
              )}
            </strong>
          </span>
        ))}
      </div>
      <div className={s.chartLayout}>
        <div className={s.chartScale} aria-hidden="true">
          {[4, 3, 2, 1, 0].map((mult) => (
            <span key={mult}>{shortNumber(mult * step, lang)}</span>
          ))}
        </div>
        <div className={s.plot}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[0, 25, 50, 75, 100].map((level) => (
              <line key={level} x1="0" x2="100" y1={level} y2={level} className={s.gridLine} />
            ))}
            {max > 0 && (
              <>
                <polygon points={'0,100 ' + line('views') + ' 100,100'} className={s.area} />
                {series.map((key) => (
                  <polyline key={key} data-series={key} points={line(key)} className={s.trace} />
                ))}
                <line className={s.cursor} x1={x(index)} x2={x(index)} y1="0" y2="100" />
              </>
            )}
          </svg>
          {max > 0 ? (
            series.map((key) => (
              <span
                key={key}
                data-series={key}
                className={s.dot}
                style={{ left: x(index) + '%', top: y(current[key]) + '%' }}
              />
            ))
          ) : (
            <span className={s.chartEmpty}>{t('noTraffic')}</span>
          )}
          <input
            type="range"
            min="0"
            max={last}
            step="1"
            value={index}
            aria-label={t('selectDay')}
            aria-valuetext={[readable, t('views'), current.views, t('clicks'), current.clicks].join(' ')}
            onChange={(e) => setCursor(e.currentTarget.valueAsNumber)}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return
              const rect = e.currentTarget.getBoundingClientRect()
              setCursor(Math.round(((e.clientX - rect.left) / rect.width) * last))
            }}
          />
        </div>
        <div className={s.chartDates} aria-hidden="true">
          {[0, 0.25, 0.5, 0.75, 1].map((pos) => (
            <span key={pos}>{tick.format(new Date(points[Math.round(pos * last)].date))}</span>
          ))}
        </div>
      </div>
      <div className={s.chartReadout}>
        <time dateTime={current.date}>{readable}</time>
        {series.map((key) => (
          <span key={key} className={s.series} data-series={key}>
            {t(key)} <strong>{shortNumber(current[key], lang)}</strong>
          </span>
        ))}
      </div>
    </section>
  )
}

const actionLabels: Record<Activity['action'], Key> = {
  approve: 'didApprove',
  reject: 'didReject',
  retry: 'didRetry',
  feature: 'didFeature',
  unfeature: 'didUnfeature',
  hide: 'didHide',
  delete: 'didDelete',
  block: 'didBlock',
  unblock: 'didUnblock',
}

function ActivityLog({ data }: { data: Data }) {
  const { lang, t, href } = useStudio()
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const [limit, setLimit] = useState(20)
  const members = new Map(data.users?.map((user) => [user.id, user.email]))
  const tools = new Map(data.tools.map((tool) => [tool.slug, tool]))
  const log = data.activity || []
  const clock = new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZone: 'UTC',
  })
  const results = log.flatMap((entry) => {
    const isUser = entry.action === 'block' || entry.action === 'unblock'
    if (group && group !== (isUser ? 'user' : 'tool')) return []
    const actor = (entry.actor && members.get(entry.actor)) || t('formerUser')
    const tool = isUser || entry.action === 'delete' ? undefined : tools.get(entry.entity)
    const name = (isUser ? members.get(entry.entity) : tool?.name) || entry.entity
    const label = t(actionLabels[entry.action])
    if (![actor, entry.entity, name, label].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
      return []
    return [{ entry, actor, name, tool, label, isUser }]
  })
  return (
    <div className={s.stack}>
      <small>{t('recentChanges')}</small>
      {!log.length ? (
        <Empty title="noChanges" icon={History} />
      ) : (
        <>
          <div className={s.filter}>
            <SearchBox
              query={query}
              change={(value) => {
                setQuery(value)
                setLimit(20)
              }}
              label="actionSearch"
            />
            <select
              aria-label={t('allActions')}
              value={group}
              onChange={(e) => {
                setGroup(e.target.value)
                setLimit(20)
              }}
              className={s.input}
            >
              <option value="">{t('allActions')}</option>
              <option value="tool">{t('toolChanges')}</option>
              <option value="user">{t('userChanges')}</option>
            </select>
          </div>
          {!results.length ? (
            <Empty title="noResults" icon={Search}>
              <button
                className={s.button}
                onClick={() => {
                  setGroup('')
                  setQuery('')
                }}
              >
                {t('clear')}
              </button>
            </Empty>
          ) : (
            <ol className={s.activityList}>
              {results.slice(0, limit).map(({ entry, actor, name, tool, label, isUser }) => {
                const tone = ['delete', 'block'].includes(entry.action)
                  ? 'bad'
                  : ['approve', 'unblock', 'feature'].includes(entry.action)
                    ? 'ok'
                    : ''
                return (
                  <li key={entry.id}>
                    <span className={s.logIcon}>
                      {isUser ? <Users size={17} /> : <ListChecks size={17} />}
                    </span>
                    <div>
                      <div className={s.line}>
                        <span className={s.badge} data-tone={tone}>
                          {label}
                        </span>
                        {tool?.status === 'published' ? (
                          <a className={s.link} href={href('tools/' + tool.slug)}>
                            {name}
                          </a>
                        ) : (
                          <strong>{name}</strong>
                        )}
                      </div>
                      <small>
                        {t('operator')} · {actor}
                      </small>
                    </div>
                    <time dateTime={entry.createdAt}>{clock.format(new Date(entry.createdAt))}</time>
                  </li>
                )
              })}
            </ol>
          )}
          {results.length > limit && (
            <button className={s.button} onClick={() => setLimit(limit + 20)}>
              {t('more')} ({results.length - limit})
            </button>
          )}
        </>
      )}
    </div>
  )
}
