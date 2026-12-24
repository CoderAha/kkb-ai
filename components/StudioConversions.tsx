import { useEffect, useState } from 'react'
import { Download, SearchX, GitCompareArrows, ArrowUpRight, ExternalLink } from 'lucide-react'
import { conversionText } from '@/lib/conversion-text'
import {
  conversionTotals,
  type ConversionReport,
  type ConversionDay,
  type SearchSegment,
  type Purpose,
} from '@/lib/conversions'
import { api, downloadCSV, Failure, Load, useStudio, type Data } from './StudioCommon'
import { errorKey, type Key } from './StudioText'
import s from './Studio.module.css'
import css from './StudioConversions.module.css'

const measures = [
  ['zeroRate', 'misses', 'searches', SearchX],
  ['compareRate', 'compared', 'visits', GitCompareArrows],
  ['outboundRate', 'outbound', 'visits', ExternalLink],
  ['directRate', 'viaComparison', 'compared', ArrowUpRight],
] as const

export function StudioConversions({ snapshot }: { snapshot: Data }) {
  const { t, lang } = useStudio()
  const label = conversionText(lang)
  const [period, setPeriod] = useState(7)
  const [report, setReport] = useState<ConversionReport | null>(null)
  const [error, setError] = useState<Key | null>(null)
  const [retry, setRetry] = useState(0)
  const [only, setOnly] = useState(false)
  const [limit, setLimit] = useState(10)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    setError(null)
    setReport(null)
    setLimit(10)
    setExpanded(false)
    api<ConversionReport>('conversions?days=' + period, undefined, signal)
      .then((data) => {
        if (!signal.aborted) setReport(data)
      })
      .catch((reason) => {
        if (!signal.aborted) setError(errorKey(reason))
      })
    return () => controller.abort()
  }, [period, retry, snapshot])

  const picker = (
    <div className={s.filter}>
      <select
        className={s.input}
        value={period}
        aria-label={t('rangeLabel')}
        onChange={(event) => setPeriod(Number(event.target.value))}
      >
        <option value={1}>{t('rangeToday')} · UTC</option>
        <option value={7}>{t('rangeWeek')} · UTC</option>
        <option value={30}>{t('rangeMonth')} · UTC</option>
        <option value={90}>{label('quarter')} · UTC</option>
      </select>
    </div>
  )
  if (error)
    return (
      <>
        {picker}
        <Failure error={error} />
        <button type="button" className={s.button} onClick={() => setRetry((n) => n + 1)}>
          {t('retry')}
        </button>
      </>
    )
  if (!report)
    return (
      <>
        {picker}
        <Load />
      </>
    )

  const { days, segments } = report
  const totals = conversionTotals(days)
  const formatter = new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 })
  const numbers = new Intl.NumberFormat(lang)
  const n = (value: number) => numbers.format(value)
  const rate = (count: number, base: number) => (base ? formatter.format(count / base) : '—')
  const metric = (key: 'searches' | 'misses' | 'visits' | 'compared' | 'outbound' | 'viaComparison') =>
    key === 'visits' ? t('visits') : key === 'viaComparison' ? label('direct') : label(key)
  const purpose = (key: Purpose) => (key === 'other' || key === 'alternatives' ? label(key) : t(key))
  const rows = only ? segments.filter((segment) => segment.misses) : segments
  const range = days[days.length - 1].day + '_' + days[0].day
  const dailyKeys = ['visits', 'compared', 'outbound', 'viaComparison', 'searches', 'misses'] as const
  function exportDays() {
    downloadCSV(
      'conversions-' + range,
      [t('day') + ' (UTC)', ...dailyKeys.map(metric), ...measures.map(([title]) => label(title))],
      days.map((day) => [
        day.day,
        ...dailyKeys.map((k) => day[k]),
        ...measures.map(([, part, base]) => rate(day[part], day[base])),
      ]),
    )
  }
  function exportSearches() {
    downloadCSV(
      'searches-' + (only ? 'misses-' : '') + range,
      [
        label('language'),
        label('purpose'),
        t('category'),
        t('price'),
        label('searches'),
        label('misses'),
        label('zeroRate'),
      ],
      rows.map((row) => [
        row.lang,
        purpose(row.purpose),
        row.category ? t(row.category) : label('all'),
        row.pricing ? t(row.pricing) : label('all'),
        row.searches,
        row.misses,
        rate(row.misses, row.searches),
      ]),
    )
  }
  const duration = (day: ConversionDay) => day.day
  const describe = (row: SearchSegment) =>
    [t(row.lang), row.category && t(row.category), row.pricing && t(row.pricing)].filter(Boolean).join(' · ')
  return (
    <>
      <div className={s.between}>
        {picker}
        <span className={css.range}>
          {days[days.length - 1].day} — {days[0].day} · UTC
        </span>
      </div>
      <div className={css.metrics}>
        {measures.map(([title, part, base, Icon]) => (
          <article className={css.rate} key={title}>
            <span className={s.line}>
              <Icon size={16} />
              {label(title)}
            </span>
            <strong>{rate(totals[part], totals[base])}</strong>
            <div className={css.track}>
              <div style={{ width: (totals[base] ? (100 * totals[part]) / totals[base] : 0) + '%' }} />
            </div>
            <small>
              {n(totals[part])} {metric(part)} / {n(totals[base])} {metric(base)}
            </small>
          </article>
        ))}
      </div>
      <p className={s.muted}>{label('usage')}</p>
      <section className={s.stack}>
        <div className={s.between}>
          <h2>{label('segments')}</h2>
          {!!rows.length && (
            <button className={s.button} type="button" onClick={exportSearches}>
              <Download size={16} />
              {t('exportCSV')}
            </button>
          )}
        </div>
        <small>{label('privacy')}</small>
        <label className={s.tick}>
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => {
              setOnly(e.target.checked)
              setLimit(10)
            }}
          />
          {label('only')}
        </label>
        {!rows.length ? (
          <p className={s.muted}>{segments.length ? label('noMisses') : label('empty')}</p>
        ) : (
          <div className={css.scroller} tabIndex={0} role="region" aria-label={label('segments')}>
            <table aria-label={label('segments')}>
              <thead>
                <tr>
                  <th scope="col">
                    {label('purpose')} · {label('language')}
                  </th>
                  <th scope="col">{label('searches')}</th>
                  <th scope="col">{label('misses')}</th>
                  <th scope="col">{label('zeroRate')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((row) => (
                  <tr key={[row.lang, row.category, row.pricing, row.purpose].join('/')}>
                    <th scope="row">
                      {purpose(row.purpose)}
                      <small>{describe(row)}</small>
                    </th>
                    <td>{n(row.searches)}</td>
                    <td>{n(row.misses)}</td>
                    <td>{rate(row.misses, row.searches)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {rows.length > limit && (
          <div>
            <button type="button" className={s.button} onClick={() => setLimit((v) => v + 20)}>
              {t('more')} ({n(rows.length - limit)})
            </button>
          </div>
        )}
      </section>
      <section className={s.stack}>
        <div className={s.between}>
          <h2>{t('dayDetail')} · UTC</h2>
          <button type="button" className={s.button} onClick={exportDays}>
            <Download size={16} />
            {t('exportCSV')}
          </button>
        </div>
        <div className={css.scroller} tabIndex={0} role="region" aria-label={t('dayDetail')}>
          <table aria-label={t('dayDetail')}>
            <thead>
              <tr>
                <th scope="col">{t('day')}</th>
                {dailyKeys.map((key) => (
                  <th key={key} scope="col">
                    {metric(key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.slice(0, expanded ? days.length : 7).map((day) => (
                <tr key={day.day}>
                  <th scope="row">
                    <time dateTime={day.day}>{duration(day)}</time>
                  </th>
                  {dailyKeys.map((key) => (
                    <td key={key}>{n(day[key])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {days.length > 7 && (
          <div>
            <button
              type="button"
              className={s.button}
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {t(expanded ? 'collapse' : 'more')}
            </button>
          </div>
        )}
      </section>
    </>
  )
}
