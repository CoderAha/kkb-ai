import { useState } from 'react'
import { ArrowUpRight, BadgeCheck, Download, Globe2, Send, Users, X } from 'lucide-react'
import { downloadCSV, useStudio, type Attribution, type ChannelDay, type Member } from './StudioCommon'
import type { Key } from './StudioText'
import s from './Studio.module.css'

type Translate = ReturnType<typeof useStudio>['t']
const metrics = [
  ['visits', 'visits', Globe2],
  ['registrations', 'registrations', Users],
  ['verified', 'verifiedLabel', BadgeCheck],
  ['submissions', 'submissions', Send],
] as const
const periods = [
  [0, 'rangeAll'],
  [30, 'rangeMonth'],
  [7, 'rangeWeek'],
  [1, 'rangeToday'],
] as const
type Period = (typeof periods)[number][0]
type SignupFilter = { days: Period; source: string; medium?: string; campaign?: string }

function sourceName(source: string, t: Translate) {
  if (!source || source === 'unknown') return t('sourceUnknown')
  return source === 'direct' ? t('sourceDirect') : source
}

function mediumName(medium: string, t: Translate) {
  return medium === 'referral' ? t('mediumReferral') : medium === 'utm' ? 'UTM' : medium
}

function cutoff(days: Period) {
  const today = new Date().toISOString().slice(0, 10)
  const since = days ? new Date(Date.parse(today) - (days - 1) * 86400000).toISOString().slice(0, 10) : ''
  return { today, since, includes: (day: string) => day >= since && day <= today }
}

function PeriodPicker({ days, change, label }: { days: Period; change: (days: Period) => void; label: Key }) {
  const { t } = useStudio()
  return (
    <select
      className={s.input}
      aria-label={t(label)}
      value={days}
      onChange={(e) => change(Number(e.target.value) as Period)}
    >
      {periods.map(([value, key]) => (
        <option key={key} value={value}>
          {t(key)} · UTC
        </option>
      ))}
    </select>
  )
}

function MediumDetails({ medium, campaign }: { medium?: string; campaign?: string }) {
  const { t } = useStudio()
  return (
    <>
      {medium && (
        <small>
          {t('medium')} · <bdi>{mediumName(medium, t)}</bdi>
        </small>
      )}
      {campaign && (
        <small>
          {t('campaign')} · <bdi>{campaign}</bdi>
        </small>
      )}
    </>
  )
}

export function SignupSource({ attribution }: { attribution: Member['attribution'] }) {
  const { t } = useStudio()
  return (
    <div className={s.signupSource}>
      <small>{t('signupSource')}</small>
      <bdi>{sourceName(attribution?.source || '', t)}</bdi>
      <MediumDetails {...attribution} />
    </div>
  )
}

// The filters travel in the fragment so they never enter server access logs.
function filterHash(filter: SignupFilter) {
  const fields = new URLSearchParams()
  if (filter.days) fields.set('days', String(filter.days))
  if (filter.source) fields.set('source', filter.source)
  if (filter.medium !== undefined) fields.set('medium', filter.medium)
  if (filter.campaign !== undefined) fields.set('campaign', filter.campaign)
  return fields.size ? '#' + fields.toString() : ''
}

function readFilters(): SignupFilter {
  const fields = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.hash.slice(1))
  const days = periods.find(([value]) => value === Number(fields.get('days')))?.[0] || 0
  const source = fields.get('source') || ''
  const medium = fields.get('medium') ?? undefined
  const campaign = fields.get('campaign') ?? undefined
  return { days, source, medium, campaign }
}

export function useSignupFilters(users: Member[], onChange: () => void) {
  const { t, lang } = useStudio()
  const [filter, setFilter] = useState(readFilters)
  const { days, source, medium, campaign } = filter
  const range = cutoff(days)
  const sources = [
    ...new Set(users.filter((u) => u.role !== 'admin').map((u) => u.attribution?.source || 'unknown')),
  ]
  const filtered = users.filter((user) => {
    if (days && !range.includes(user.createdAt.slice(0, 10))) return false
    if (!source) return true
    const entry = user.attribution
    return (
      user.role !== 'admin' &&
      (entry?.source || 'unknown') === source &&
      (medium === undefined || medium === (entry?.medium || '')) &&
      (campaign === undefined || campaign === (entry?.campaign || ''))
    )
  })
  function change(next: SignupFilter) {
    setFilter(next)
    onChange()
    window.history.replaceState(
      window.history.state,
      '',
      window.location.pathname + window.location.search + filterHash(next),
    )
  }
  const reset = () => change({ days: 0, source: '' })
  const controls = (
    <div className={s.filter}>
      <select
        className={s.input}
        value={source}
        onChange={(e) => change({ days, source: e.target.value })}
        aria-label={t('signupSource')}
      >
        <option value="">{t('allSources')}</option>
        {sources
          .sort((a, b) => sourceName(a, t).localeCompare(sourceName(b, t), lang))
          .map((item) => (
            <option value={item} key={item}>
              {sourceName(item, t)}
            </option>
          ))}
      </select>
      <PeriodPicker label="signupPeriod" days={days} change={(days) => change({ ...filter, days })} />
      {(source || days > 0) && (
        <button className={s.crumb} type="button" onClick={reset}>
          {t('clear')}
        </button>
      )}
      {(medium || campaign) && (
        <button type="button" className={s.chips} onClick={() => change({ days, source })} title={t('clear')}>
          <MediumDetails medium={medium} campaign={campaign} />
          <X size={15} />
        </button>
      )}
    </div>
  )
  return { filtered, controls, reset }
}

function group(rows: ChannelDay[], detailed: boolean) {
  const groups = new Map<string, ChannelDay>()
  const totals = { visits: 0, registrations: 0, verified: 0, submissions: 0 }
  for (const row of rows) {
    const source = row.source || 'unknown'
    const key = JSON.stringify(detailed ? [source, row.medium, row.campaign] : [source])
    const item = groups.get(key) || {
      ...row,
      source,
      visits: 0,
      registrations: 0,
      verified: 0,
      submissions: 0,
    }
    for (const [metric] of metrics) {
      item[metric] += row[metric]
      totals[metric] += row[metric]
    }
    groups.set(key, item)
  }
  const entries = [...groups].sort(
    ([, a], [, b]) =>
      b.registrations - a.registrations ||
      b.submissions - a.submissions ||
      b.visits - a.visits ||
      a.source.localeCompare(b.source),
  )
  return { totals, entries }
}

export function ChannelReport({ rows }: { rows: ChannelDay[] }) {
  const { t, lang, href } = useStudio()
  const [days, setDays] = useState<Period>(0)
  const [detailed, setDetailed] = useState(false)
  const [limit, setLimit] = useState(20)
  const range = cutoff(days)
  const daily = rows.filter((row) => range.includes(row.day))
  const { totals, entries } = group(daily, detailed)
  const count = Intl.NumberFormat(lang)
  function download() {
    const headers = [
      t('day') + ' (UTC)',
      t('source'),
      t('medium'),
      t('campaign'),
      ...metrics.map(([, key]) => t(key)),
    ]
    const records = daily.map((row) => [
      row.day,
      row.source || 'unknown',
      row.medium,
      row.campaign,
      ...metrics.map(([key]) => row[key]),
    ])
    downloadCSV('channels-' + (range.since || 'all') + '-' + range.today, headers, records)
  }
  return (
    <>
      <div className={s.between}>
        <div className={s.filter}>
          <PeriodPicker
            label="rangeLabel"
            days={days}
            change={(period) => {
              setDays(period)
              setLimit(20)
            }}
          />
        </div>
        <button
          type="button"
          className={s.button}
          title={t('channelReport')}
          disabled={!daily.length}
          onClick={download}
        >
          <Download size={16} />
          {t('exportCSV')}
        </button>
      </div>
      <div className={s.metrics} aria-live="polite">
        {metrics.map(([key, label, Icon]) => (
          <div key={key} className={s.metric}>
            <span>
              <Icon size={16} />
              {t(label)}
            </span>
            <strong>{count.format(totals[key])}</strong>
          </div>
        ))}
      </div>
      <div className={s.stack}>
        <div className={s.channelSwitch} role="group" aria-label={t('channels')}>
          {(['groupBySource', 'groupByCampaign'] as const).map((key, index) => (
            <button
              key={key}
              type="button"
              aria-pressed={detailed === !!index}
              onClick={() => {
                setDetailed(!!index)
                setLimit(20)
              }}
            >
              {t(key)}
            </button>
          ))}
        </div>
        {!entries.length ? (
          <p className={s.muted}>{t('noAction')}</p>
        ) : (
          <div className={s.channelList}>
            <div className={s.channelHead} aria-hidden="true">
              <span>{t('source')}</span>
              {metrics.map(([key, label]) => (
                <span key={key}>{t(label)}</span>
              ))}
            </div>
            {entries.slice(0, limit).map(([key, item]) => {
              const label = sourceName(item.source, t)
              const filters = filterHash({
                days,
                source: item.source,
                ...(detailed ? { medium: item.medium, campaign: item.campaign } : {}),
              })
              return (
                <section key={key} className={s.channelLine}>
                  <div>
                    {item.registrations > 0 ? (
                      <a
                        className={s.link}
                        href={href('admin') + '?tab=users' + filters}
                        title={t('channelAccounts')}
                      >
                        <bdi>{label}</bdi>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <strong>
                        <bdi>{label}</bdi>
                      </strong>
                    )}
                    {detailed && <MediumDetails {...item} />}
                  </div>
                  <dl>
                    {metrics.map(([metric, name]) => (
                      <div key={metric}>
                        <dt>{t(name)}</dt>
                        <dd>{count.format(item[metric])}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )
            })}
          </div>
        )}
        {entries.length > limit && (
          <button className={s.button} type="button" onClick={() => setLimit(limit + 20)}>
            {t('more')} ({entries.length - limit})
          </button>
        )}
      </div>
      <div className={s.stack}>
        <small>{t('channelCounting')}</small>
        <small>{t('channelUnknown')}</small>
      </div>
    </>
  )
}
