import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Download,
  FileText,
  Filter,
  Globe2,
  History,
  ListChecks,
  RefreshCw,
  Search,
  Send,
  X,
} from 'lucide-react'
import { site } from '@/lib/ui'
import { seoText } from '@/lib/seo-text'
import type { SeoAction, SeoProvider, SeoReport, SeoResponse, SeoStatus } from '@/lib/seo-types'
import { api, downloadCSV, Failure, Load, Notice, useAction, useStudio, type Data } from './StudioCommon'
import { errorKey, type Key } from './StudioText'
import s from './Studio.module.css'
import css from './StudioSeo.module.css'

type Label = ReturnType<typeof seoText>
type Filters = {
  provider: SeoProvider | ''
  status: SeoStatus | ''
  q: string
  page: number
  history: boolean
}
type Receipt = Extract<SeoAction, { action: 'record' }>
const initial: Filters = { provider: '', status: '', q: '', page: 1, history: false }
const engines: SeoProvider[] = ['google', 'indexnow', 'baidu']
const states: SeoStatus[] = ['pending', 'sending', 'accepted', 'processing', 'failed', 'unknown']
const manual: Record<Receipt['code'], Receipt['status']> = {
  MANUAL_SUCCESS: 'accepted',
  MANUAL_SUBMITTED: 'processing',
  MANUAL_FAILURE: 'failed',
  MANUAL_QUOTA: 'failed',
  MANUAL_UNKNOWN: 'unknown',
}
const consoles = {
  google:
    'https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3A' +
    encodeURIComponent(new URL(site).hostname),
  baidu: 'https://ziyuan.baidu.com/linksubmit/index?site=' + encodeURIComponent(site),
  bing: 'https://www.bing.com/webmasters/',
  yandex: 'https://webmaster.yandex.com/',
}
function providerName(label: Label, id: SeoProvider) {
  return id === 'baidu' ? label('baidu') : id === 'indexnow' ? 'IndexNow' : 'Google'
}
function describe(label: Label, code?: string) {
  switch (code) {
    case 'BAIDU_TLS_UNAVAILABLE':
      return label('tls')
    case 'BAIDU_TOKEN':
    case 'GOOGLE_AUTH':
    case 'HTTP_401':
    case 'HTTP_403':
      return label('auth')
    case 'GOOGLE_QUOTA':
    case 'BAIDU_QUOTA':
    case 'QUOTA_EXHAUSTED':
    case 'HTTP_429':
    case 'MANUAL_QUOTA':
      return label('quota')
    case 'BAIDU_PARTIAL':
    case 'PARTIAL_UNKNOWN':
      return label('partial')
    case 'NETWORK_ERROR':
    case 'NETWORK_TIMEOUT':
    case 'INVALID_RESPONSE':
    case 'INTERRUPTED':
    case 'BAIDU_UNCERTAIN':
      return label('network')
    case 'NOT_CONFIGURED':
      return label('offline')
    case 'HTTP_202':
      return label('keyPending')
    case 'BAIDU_SITE':
    case 'INVALID_URL':
    case 'HTTP_422':
      return label('siteError')
    case 'SITEMAP_ERRORS':
      return label('mapError')
    case 'SITEMAP_PENDING':
      return label('processing')
    case 'MANUAL_SUBMITTED':
    case 'MANUAL_SUCCESS':
    case 'MANUAL_FAILURE':
    case 'MANUAL_UNKNOWN':
      return label('manual')
    default:
      return ''
  }
}
function indexText(label: Label, indexed?: boolean) {
  return label(indexed === true ? 'indexed' : indexed === false ? 'notIndexed' : 'unconfirmed')
}
function tone(status: SeoStatus) {
  return status === 'accepted'
    ? 'ok'
    : status === 'failed'
      ? 'bad'
      : status === 'pending'
        ? undefined
        : 'wait'
}
function query(filters: Filters) {
  const params = new URLSearchParams({ page: String(filters.page) })
  if (filters.provider) params.set('provider', filters.provider)
  if (filters.status) params.set('status', filters.status)
  if (filters.q) params.set('q', filters.q)
  if (filters.history) params.set('history', '1')
  return 'seo?' + params
}
function External({ name, url }: { name: string; url: string }) {
  return (
    <a className={s.link} href={url} target="_blank" rel="noopener noreferrer">
      {name}
      <ArrowUpRight size={14} aria-hidden />
    </a>
  )
}
function ProviderLinks({ id, label, property }: { id: SeoProvider; label: Label; property?: string }) {
  return (
    <div className={s.line}>
      {id === 'indexnow' ? (
        <>
          <External name="Bing" url={consoles.bing} />
          <External name="Yandex" url={consoles.yandex} />
        </>
      ) : (
        <External
          name={id === 'google' ? 'Search Console' : label('baidu')}
          url={
            id === 'google' && property === site + '/'
              ? 'https://search.google.com/search-console/sitemaps?resource_id=' +
                encodeURIComponent(property)
              : consoles[id]
          }
        />
      )}
    </div>
  )
}

export default function StudioSeo({ snapshot }: { snapshot: Data }) {
  const { lang, t } = useStudio()
  const label = seoText(lang)
  const [filters, setFilters] = useState(initial)
  const [search, setSearch] = useState('')
  const [report, setReport] = useState<SeoReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<Key | null>(null)
  const [version, setVersion] = useState(0)
  const [notice, setNotice] = useState('')
  const list = useRef<HTMLElement>(null)
  const { busy, error, run, setError } = useAction()
  const refresh = () => setVersion((v) => v + 1)
  useEffect(() => {
    const ctl = new AbortController()
    const { signal } = ctl
    let timer: ReturnType<typeof setTimeout> | undefined
    setLoading(true)
    setLoadError(null)
    api<SeoReport>(query(filters), undefined, signal)
      .then((result) => {
        if (signal.aborted) return
        setReport(result)
        if (result.busy) timer = setTimeout(() => setVersion((v) => v + 1), 5000)
      })
      .catch((reason) => {
        if (!signal.aborted) {
          setLoadError(errorKey(reason))
          setReport(null)
        }
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })
    return () => {
      ctl.abort()
      clearTimeout(timer)
    }
  }, [filters, version, snapshot])
  function change(next: Partial<Filters>, scroll = false) {
    setFilters((old) => ({ ...old, page: 1, ...next }))
    if (scroll) list.current?.scrollIntoView({ block: 'start' })
  }
  if (loadError)
    return (
      <>
        <Failure error={loadError} />
        <div>
          <button className={s.button} onClick={refresh}>
            {t('retry')}
          </button>
        </div>
      </>
    )
  if (!report) return <Load />
  const { sitemap, providers, items, total, page, pageSize } = report
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const number = new Intl.NumberFormat(lang)
  const fmt = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' })
  const when = (date?: string) =>
    date && Number.isFinite(Date.parse(date)) ? fmt.format(new Date(date)) : '—'
  const n = (value?: number) => (value === undefined ? '—' : number.format(value))
  const configured = (id: SeoProvider) => providers.some((p) => p.id === id && p.configured)
  const locked = busy || report.busy || loading
  function act(action: SeoAction, done?: () => void) {
    if (locked) return
    if (action.action === 'submitSitemap' && !window.confirm(label('confirmMap'))) return
    if (action.action === 'record' && !window.confirm(label('confirmReceipt'))) return
    setNotice('')
    void run(async () => {
      try {
        const result = await api<SeoResponse>('seo', action)
        const title =
          action.action === 'record'
            ? label('recorded')
            : action.action === 'inspect'
              ? 'Google · ' + action.url + ' · ' + indexText(label, result.indexed)
              : label('taskDone')
        const receipt = [
          title,
          result.sent !== undefined ? label('attempts') + ' ' + n(result.sent) : '',
          describe(label, result.code),
          result.code,
        ]
        setNotice(receipt.filter(Boolean).join(' · '))
        done?.()
      } finally {
        refresh()
      }
    })
  }
  function exportPage() {
    downloadCSV(
      'seo-' + (filters.history ? 'history' : 'queue') + '-' + page,
      [
        label('channel'),
        'URL',
        label('status'),
        label('code'),
        label('attempts'),
        t('updatedAt') + ' (UTC)',
        label('nextRun') + ' (UTC)',
        'Google',
        label('inspected') + ' (UTC)',
        label('removed'),
      ],
      items.map((row) => [
        providerName(label, row.provider),
        row.url,
        label(row.status),
        row.code || '',
        row.attempts,
        row.updatedAt,
        row.nextRun || '',
        row.inspectedAt ? indexText(label, row.indexed) : '',
        row.inspectedAt || '',
        row.removed ? label('removed') : '',
      ]),
    )
  }
  const activity =
    error === 'CONFLICT' ? (
      <Notice tone="error">{label('busy')}</Notice>
    ) : error ? (
      <Failure error={error} />
    ) : notice ? (
      <Notice>{notice}</Notice>
    ) : null
  const active = filters.provider || filters.status || filters.q || search
  return (
    <div className={css.layout}>
      <section className={css.head}>
        <div className={s.stack}>
          <div className={s.line}>
            <FileText size={17} aria-hidden />
            <External url={sitemap.url} name={label('sitemap')} />
            <strong>{n(sitemap.total)} URL</strong>
            {['kkb.ai', 'fh6.kkb.ai'].map((host) => (
              <External
                key={host}
                name={'Ahrefs · ' + host}
                url={
                  'https://app.ahrefs.com/site-explorer/overview?mode=prefix&target=' +
                  encodeURIComponent(host + '/')
                }
              />
            ))}
          </div>
          <p className={s.muted}>{label('notice')}</p>
        </div>
        <button
          className={s.button + ' ' + s.primary}
          disabled={locked}
          onClick={() => act({ action: 'sync' })}
        >
          <RefreshCw size={16} aria-hidden className={busy || report.busy ? s.spinner : ''} />
          {label(report.busy ? 'run' : 'sync')}
        </button>
      </section>
      {activity && (
        <div className={css.feedback}>
          {activity}
          <button
            className={s.icon}
            aria-label={t('cancel')}
            onClick={() => {
              setNotice('')
              setError(null)
            }}
          >
            <X size={15} />
          </button>
        </div>
      )}
      <section className={css.providers} aria-label={label('channel')}>
        {engines.map((id) => {
          const p = providers.find((value) => value.id === id)
          if (!p) return null
          return (
            <article className={css.provider} key={p.id}>
              <div className={s.between}>
                <h2>{providerName(label, id)}</h2>
                <span className={s.badge} data-tone={p.configured ? 'ok' : 'wait'}>
                  {label(p.configured ? 'configured' : 'offline')}
                </span>
              </div>
              <ProviderLinks id={id} label={label} property={sitemap.property} />
              {id === 'google' ? (
                <dl className={css.data}>
                  <div>
                    <dt>{label('mapSize')}</dt>
                    <dd>{n(sitemap.total)}</dd>
                  </div>
                  <div>
                    <dt>{label('discovered')}</dt>
                    <dd>{n(sitemap.discovered)}</dd>
                  </div>
                  <div>
                    <dt>{label('read')}</dt>
                    <dd>{when(sitemap.lastRead)}</dd>
                  </div>
                  {sitemap.checked !== undefined && (
                    <>
                      <div>
                        <dt>{label('sample')}</dt>
                        <dd>{n(sitemap.checked)}</dd>
                      </div>
                      <div>
                        <dt>{label('indexed')}</dt>
                        <dd>{n(sitemap.indexed)}</dd>
                      </div>
                      <div>
                        <dt>{label('notIndexed')}</dt>
                        <dd>{n(sitemap.unindexed)}</dd>
                      </div>
                    </>
                  )}
                </dl>
              ) : (
                <div className={css.data}>
                  {(['pending', 'accepted', 'processing', 'failed', 'unknown'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setSearch('')
                        change({ provider: id, status, history: false, q: '' }, true)
                      }}
                    >
                      <span>{label(status)}</span>
                      <strong>{n(p[status])}</strong>
                    </button>
                  ))}
                  {id === 'baidu' && (
                    <div>
                      <span>{label('remaining')}</span>
                      <strong>{n(p.remaining)}</strong>
                    </div>
                  )}
                </div>
              )}
              <div className={css.providerBottom}>
                {id === 'google' && sitemap.reportCode && (
                  <small>
                    {describe(label, sitemap.reportCode) || sitemap.reportCode} · {when(sitemap.reportAt)}
                  </small>
                )}
                <small>
                  {label('lastRun')} · {when(p.lastRun)}
                </small>
                {p.nextRun && (
                  <small>
                    {label('nextRun')} · {when(p.nextRun)}
                  </small>
                )}
                {id === 'google' && p.configured && (
                  <button
                    className={s.button}
                    disabled={locked}
                    onClick={() => act({ action: 'submitSitemap' })}
                  >
                    <Send size={15} aria-hidden />
                    {label('submitMap')}
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </section>
      <ManualReceipt sitemap={sitemap.url} act={act} locked={locked} />
      <section className={s.stack + ' ' + css.list} ref={list} aria-label={label('queue')}>
        <div className={s.between}>
          <div className={css.toggle} role="group" aria-label={label('status')}>
            <button aria-pressed={!filters.history} onClick={() => change({ history: false })}>
              <ListChecks size={16} aria-hidden />
              {label('queue')}
            </button>
            <button aria-pressed={filters.history} onClick={() => change({ history: true })}>
              <History size={16} aria-hidden />
              {label('history')}
            </button>
          </div>
          <button className={s.crumb} disabled={!items.length || loading} onClick={exportPage}>
            <Download size={15} aria-hidden />
            {label('exportPage')}
          </button>
        </div>
        <p className={s.muted}>{label('hint')}</p>
        <form
          className={css.filter}
          onSubmit={(e) => {
            e.preventDefault()
            change({ q: search.trim() })
          }}
        >
          <select
            className={s.input}
            value={filters.provider}
            aria-label={label('channel')}
            onChange={(e) => change({ provider: e.target.value as Filters['provider'] })}
          >
            <option value="">{label('allProviders')}</option>
            {engines.map((k) => (
              <option value={k} key={k}>
                {providerName(label, k)}
              </option>
            ))}
          </select>
          <select
            className={s.input}
            value={filters.status}
            aria-label={label('status')}
            onChange={(e) => change({ status: e.target.value as Filters['status'] })}
          >
            <option value="">{t('allStatuses')}</option>
            {states.map((k) => (
              <option key={k} value={k}>
                {label(k)}
              </option>
            ))}
          </select>
          <div className={css.query}>
            <input
              type="search"
              className={s.input}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              maxLength={255}
              aria-label={label('find')}
              placeholder={label('find')}
            />
            <button type="submit" className={s.icon} aria-label={label('find')}>
              <Search size={17} />
            </button>
          </div>
        </form>
        <div className={s.between}>
          <div className={s.line}>
            <span className={css.count}>
              {n(total)} · {label(filters.history ? 'history' : 'queue')}
            </span>
            {active && (
              <button
                className={s.crumb}
                onClick={() => {
                  setSearch('')
                  change({ ...initial, history: filters.history })
                }}
              >
                <X size={14} />
                {t('clear')}
              </button>
            )}
          </div>
          <div className={css.pager}>
            <button
              className={s.icon}
              aria-label={label('previous')}
              disabled={loading || page <= 1}
              onClick={() => change({ page: page - 1 })}
            >
              <ChevronLeft size={17} />
            </button>
            <span>
              {n(page)} / {n(pages)}
            </span>
            <button
              className={s.icon}
              aria-label={label('next')}
              disabled={loading || page >= pages}
              onClick={() => change({ page: page + 1 })}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
        {loading ? (
          <Load />
        ) : !items.length ? (
          <div className={s.empty}>
            <Filter size={20} />
            {t('noResults')}
          </div>
        ) : (
          <ul className={css.rows}>
            {items.map((row) => (
              <li key={row.id}>
                <div className={css.item}>
                  <div className={s.line}>
                    <span className={s.badge} data-tone={tone(row.status)}>
                      {label(row.status)}
                    </span>
                    <strong>{providerName(label, row.provider)}</strong>
                    {row.removed && <span className={s.badge}>{label('removed')}</span>}
                    <time dateTime={row.updatedAt}>{when(row.updatedAt)}</time>
                  </div>
                  <External name={row.url} url={row.url} />
                  <small>
                    {[
                      label('attempts') + ' ' + n(row.attempts),
                      row.code,
                      describe(label, row.code),
                      row.nextRun && label('nextRun') + ' ' + when(row.nextRun),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </small>
                  {row.inspectedAt && (
                    <div className={s.line}>
                      <span
                        className={s.badge}
                        data-tone={row.indexed === true ? 'ok' : row.indexed === false ? 'wait' : undefined}
                      >
                        Google · {indexText(label, row.indexed)}
                      </span>
                      <time dateTime={row.inspectedAt}>{when(row.inspectedAt)}</time>
                    </div>
                  )}
                </div>
                {!filters.history && (
                  <div className={css.inlineActions}>
                    {!row.removed && row.provider !== 'google' && configured('google') && (
                      <button
                        className={s.button}
                        disabled={locked}
                        onClick={() => act({ action: 'inspect', url: row.url })}
                      >
                        <Search size={14} aria-hidden />
                        {label('inspect')}
                      </button>
                    )}
                    {configured(row.provider) && ['failed', 'unknown', 'processing'].includes(row.status) && (
                      <button
                        className={s.button}
                        disabled={locked}
                        onClick={() => {
                          if (row.status === 'failed' || window.confirm(label('confirmRetry')))
                            act({ action: 'retry', id: row.id })
                        }}
                      >
                        <RefreshCw size={14} aria-hidden />
                        {t('retry')}
                      </button>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

type ManualProps = {
  sitemap: string
  act: (action: SeoAction, done?: () => void) => void
  locked: boolean
}
function ManualReceipt({ sitemap, act, locked }: ManualProps) {
  const { lang, t } = useStudio()
  const label = seoText(lang)
  const [provider, setProvider] = useState<'baidu' | 'google'>('baidu')
  const [input, setInput] = useState('')
  const [code, setCode] = useState<Receipt['code'] | ''>('')
  const [info, setInfo] = useState<'copied' | 'copyFallback' | 'empty' | null>(null)
  const [invalid, setInvalid] = useState(false)
  const [hasError, setHasError] = useState(false)
  const { busy, run, error, setError } = useAction()
  const baidu = provider === 'baidu'
  const urls = baidu ? input.split(/\s+/).filter(Boolean) : [sitemap]
  const disabled = busy || locked
  function change(value: string) {
    setInput(value)
    setInfo(null)
    setInvalid(false)
    setError(null)
    setCode('')
  }
  function prefill() {
    if (input.trim() && !window.confirm(label('replace'))) return
    void run(async () => {
      const data = await api<SeoReport>(query({ ...initial, provider: 'baidu', status: 'pending' }))
      const rows = data.items
        .filter((row) => !row.removed && row.provider === 'baidu' && row.status === 'pending')
        .slice(0, 20)
      change(rows.map((item) => item.url).join('\n'))
      if (!rows.length) setInfo('empty')
    })
  }
  function copy() {
    void run(async () => {
      try {
        await navigator.clipboard.writeText(urls.join('\n'))
        setInfo('copied')
      } catch {
        setInfo('copyFallback')
      }
    })
  }
  function record(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!code || disabled) return
    if (
      baidu &&
      (urls.length < 1 ||
        urls.length > 20 ||
        new Set(urls).size !== urls.length ||
        urls.some((url) => url !== site + '/zh' && !url.startsWith(site + '/zh/')))
    ) {
      setInvalid(true)
      return
    }
    const fields = new FormData(event.currentTarget)
    const number = fields.get('number')
    const stamp = fields.get('date')
    const date = stamp ? new Date(String(stamp)) : null
    if (date && (!Number.isFinite(date.valueOf()) || date.valueOf() > Date.now())) {
      setHasError(true)
      return
    }
    const form = event.currentTarget
    const more = baidu
      ? { remaining: number ? Number(number) : undefined }
      : { discovered: number ? Number(number) : undefined, lastRead: date?.toISOString() }
    act({ action: 'record', provider, code, status: manual[code], urls, ...more }, () => {
      form.reset()
      change('')
      setHasError(false)
    })
  }
  return (
    <details className={css.manual}>
      <summary>{label('record')}</summary>
      <form className={s.stack} onSubmit={record}>
        <p className={s.muted}>{label('manualHint')}</p>
        <div className={css.manualRow}>
          <select
            aria-label={label('channel')}
            className={s.input}
            disabled={disabled}
            value={provider}
            onChange={(e) => {
              setProvider(e.target.value === 'google' ? 'google' : 'baidu')
              setInfo(null)
              setInvalid(false)
              setHasError(false)
              setCode('')
              setError(null)
            }}
          >
            <option value="baidu">{label('baidu')}</option>
            <option value="google">Google</option>
          </select>
          <ProviderLinks id={provider} label={label} />
        </div>
        {baidu ? (
          <label className={s.field}>
            {label('baiduHint')}
            <textarea
              className={s.input}
              required
              value={input}
              onChange={(e) => change(e.target.value)}
              disabled={disabled}
              spellCheck={false}
              placeholder={site + '/zh/models'}
            />
          </label>
        ) : (
          <External name={sitemap} url={sitemap} />
        )}
        <div className={s.actions}>
          {baidu && (
            <button className={s.button} type="button" disabled={disabled} onClick={prefill}>
              <ListChecks size={15} />
              {label('baiduList')}
            </button>
          )}
          <button
            className={s.button}
            type="button"
            disabled={disabled || !urls.length || urls.length > 20}
            onClick={copy}
          >
            <Clipboard size={15} />
            {label('copy')} ({urls.length})
          </button>
          {info && <span role="status">{label(info)}</span>}
        </div>
        {invalid && (
          <Notice tone="error">
            {t('INVALID_URL')} {label('baiduHint')}
          </Notice>
        )}
        <div className={css.manualFields} key={provider}>
          <label className={s.field}>
            {label('code')}
            <select
              className={s.input}
              required
              value={code}
              disabled={disabled}
              onChange={(e) => setCode(e.target.value as Receipt['code'])}
            >
              <option value="">{t('choose')}</option>
              {(Object.keys(manual) as Receipt['code'][]).map((k) => (
                <option key={k} value={k}>
                  {label(
                    k === 'MANUAL_QUOTA' ? 'quota' : k === 'MANUAL_SUBMITTED' ? 'submitPending' : manual[k],
                  )}
                </option>
              ))}
            </select>
          </label>
          <label className={s.field}>
            {label(baidu ? 'remaining' : 'discovered')} · {label('optional')}
            <input
              type="number"
              min={0}
              name="number"
              inputMode="numeric"
              className={s.input}
              disabled={disabled}
            />
          </label>
          {!baidu && (
            <label className={s.field}>
              {label('read')} · {label('optional')}
              <input
                type="date"
                name="date"
                className={s.input}
                disabled={disabled}
                onChange={() => setHasError(false)}
              />
            </label>
          )}
        </div>
        {hasError && <Notice tone="error">{t('INVALID_INPUT')}</Notice>}
        <Failure error={error} />
        <div>
          <button type="submit" className={s.button} disabled={disabled || !code || !urls.length}>
            <Check size={16} />
            {label('record')}
          </button>
        </div>
      </form>
    </details>
  )
}
