import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import { AlertCircle, CircleCheck, Eye, EyeOff, Info, LoaderCircle } from 'lucide-react'
import type { Lang, User, Tool } from '@/lib/types'
import { errorKey, translate, type Key } from './StudioText'
import s from './Studio.module.css'

export type Section = 'login' | 'register' | 'dashboard' | 'submit' | 'admin' | 'reset' | 'verify'
export type Daily = { date: string; views: number; clicks: number }
export type Proposal = Omit<Tool, 'copy'> & {
  copy: Partial<Tool['copy']>
  lang: Lang
  status: 'pending' | 'rejected'
  reason: string
  translation: 'pending' | 'running' | 'failed'
  updatedAt: string
}
export type Submission = Tool & {
  draft?: Proposal
  revision: number
  status: 'pending' | 'published' | 'rejected' | 'hidden'
  lang: Lang
  translation: 'pending' | 'done' | 'failed' | 'running'
  reason: string
  owner?: string
  updatedAt: string
  daily: Daily[]
}
export type Attribution = { source: string; medium: string; campaign: string }
export type ChannelDay = Attribution & {
  day: string
  visits: number
  registrations: number
  verified: number
  submissions: number
}
export type Member = User & { blocked: boolean; createdAt: string; attribution?: Attribution | null }
export type Activity = {
  id: string
  createdAt: string
  actor: string | null
  action: 'approve' | 'reject' | 'retry' | 'feature' | 'unfeature' | 'hide' | 'delete' | 'block' | 'unblock'
  entity: string
}
export type Data = {
  channels?: ChannelDay[]
  activity?: Activity[]
  user: User
  favorites: string[]
  saved: Tool[]
  tools: Submission[]
  daily: Daily[]
  users?: Member[]
  translationConfigured: boolean
  mailConfigured: boolean
}
export const Language = createContext<Lang>('en')
export function useStudio() {
  const lang = useContext(Language)
  return { lang, t: translate(lang), href: (path = '') => '/' + lang + (path ? '/' + path : '') }
}
export function refresh() {
  window.dispatchEvent(new Event('kkb:refresh'))
}
export function track(name: 'login' | 'sign_up' | 'submit_tool') {
  window.dispatchEvent(new CustomEvent('kkb:track', { detail: { name } }))
}
export class SubmissionConflict extends Error {
  constructor(
    readonly code: 'CONFLICT' | 'DUPLICATE_URL' | 'DUPLICATE_OWN' | 'ALREADY_LISTED',
    readonly slug?: string,
  ) {
    super(code)
  }
}
export async function api<T = { ok: boolean }>(
  path: string,
  data?: object,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch('/api/' + path, {
    method: data ? 'POST' : 'GET',
    body: data ? JSON.stringify(data) : undefined,
    credentials: 'same-origin',
    cache: 'no-store',
    redirect: 'error',
    headers: data ? { 'Content-Type': 'application/json' } : undefined,
    signal,
  })
  const result = await response.json()
  if (path === 'submit' && response.status === 409) {
    const code = result?.code
    if (code === 'CONFLICT' || code === 'DUPLICATE_URL') throw new SubmissionConflict(code)
    if (
      (code === 'DUPLICATE_OWN' || code === 'ALREADY_LISTED') &&
      typeof result.slug === 'string' &&
      /^[a-z0-9][a-z0-9_-]{0,119}$/.test(result.slug)
    )
      throw new SubmissionConflict(code, result.slug)
  }
  if (!response.ok) throw errorKey(result?.code)
  if (path === 'admin' && Array.isArray(result?.daily) && Array.isArray(result?.tools)) {
    const data = result as Data
    for (const tool of data.tools) {
      if (tool.daily.length === data.daily.length) continue
      const byDay = new Map(tool.daily.map((day) => [day.date, day]))
      tool.daily = data.daily.map(({ date }) => byDay.get(date) || { date, views: 0, clicks: 0 })
    }
  }
  return result
}
export function useAction() {
  const active = useRef(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<Key | null>(null)
  async function run(operation: () => Promise<void>) {
    if (active.current) return
    active.current = true
    setError(null)
    setBusy(true)
    try {
      await operation()
    } catch (reason) {
      setError(errorKey(reason))
    } finally {
      active.current = false
      setBusy(false)
    }
  }
  return { busy, error, setError, run }
}
export function Notice({
  children,
  tone = 'notice',
}: {
  children: ReactNode
  tone?: 'error' | 'success' | 'notice'
}) {
  const Icon = tone === 'error' ? AlertCircle : tone === 'success' ? CircleCheck : Info
  return (
    <div className={s[tone]} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon size={17} />
      <div>{children}</div>
    </div>
  )
}
export function Failure({ error }: { error: Key | null }) {
  const { t, href } = useStudio()
  return error ? (
    <Notice tone="error">
      {t(error)}{' '}
      {error === 'UNAUTHORIZED' && (
        <a className={s.link} href={href('login')}>
          {t('login')}
        </a>
      )}
    </Notice>
  ) : null
}
export function Load() {
  const { t } = useStudio()
  return (
    <div className={s.loading} role="status">
      <LoaderCircle size={24} className={s.spinner} />
      {t('loading')}
    </div>
  )
}
export function SubmitButton({
  busy,
  label,
  icon,
  full,
  danger,
}: {
  busy: boolean
  label: Key
  icon?: ReactNode
  full?: boolean
  danger?: boolean
}) {
  const { t } = useStudio()
  return (
    <button
      type="submit"
      className={[s.button, danger ? s.danger : s.primary, full ? s.full : ''].join(' ')}
      disabled={busy}
    >
      {busy ? <LoaderCircle className={s.spinner} size={17} /> : icon}
      {t(busy ? 'working' : label)}
    </button>
  )
}
export function Password({ name, title, hint = false }: { name: string; title: Key; hint?: boolean }) {
  const { t } = useStudio()
  const [visible, toggle] = useState(false)
  const Icon = visible ? EyeOff : Eye
  const current = name === 'currentPassword'
  return (
    <div className={s.field}>
      <label htmlFor={name}>{t(title)}</label>
      <div className={s.inline}>
        <input
          className={s.input}
          name={name}
          id={name}
          required
          minLength={current ? 1 : 8}
          maxLength={128}
          type={visible ? 'text' : 'password'}
          autoComplete={current ? 'current-password' : 'new-password'}
          aria-describedby={hint ? name + 'Hint' : undefined}
        />
        <button
          type="button"
          onClick={() => toggle((v) => !v)}
          aria-label={t(visible ? 'hidePassword' : 'showPassword')}
        >
          <Icon size={18} />
        </button>
      </div>
      {hint && <small id={name + 'Hint'}>{t('passwordRules')}</small>}
    </div>
  )
}
export function Logo({ name, logo }: { name: string; logo?: string }) {
  const [invalid, setInvalid] = useState('')
  const safe =
    logo && invalid !== logo && (/^\/brands\/[a-zA-Z0-9._-]+$/.test(logo) || /^https:\/\//i.test(logo))
  return (
    <div className={s.logo} aria-hidden="true">
      {safe ? (
        <img
          src={logo}
          loading="lazy"
          width="44"
          height="44"
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setInvalid(logo)}
        />
      ) : (
        Array.from(name.trim())[0]?.toUpperCase() || 'K'
      )}
    </div>
  )
}
export function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
export function dateStr(date: string | undefined, lang: Lang) {
  if (!date || Number.isNaN(Date.parse(date))) return '—'
  return new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}
export function shortNumber(value: number | undefined, lang: Lang) {
  return Intl.NumberFormat(lang, { notation: (value || 0) > 999999 ? 'compact' : 'standard' }).format(
    value || 0,
  )
}
function csvField(value: string | number) {
  // Quote separators, strip embedded newlines and neutralize spreadsheet formulas,
  // even when their operators follow whitespace or use full-width characters.
  const raw = String(value).replace(/[\u0000-\u001f\u007f]/g, ' ')
  const unsafe = /^[\s\p{Cf}]*[=+@-]/u.test(raw.normalize('NFKC'))
  return '"' + (unsafe ? "'" : '') + raw.replace(/"/g, '""') + '"'
}

export function downloadCSV(file: string, headers: string[], rows: Array<Array<string | number>>) {
  const csv = [headers, ...rows].map((row) => row.map(csvField).join(',')).join('\r\n') + '\r\n'
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'kkb-' + file.replace(/[^a-z0-9_-]/gi, '-') + '-UTC.csv'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
