import { useEffect, useState, type FormEvent } from 'react'
import {
  Check,
  ChevronDown,
  ChevronUp,
  CodeXml,
  ExternalLink,
  Link2,
  EyeOff,
  Languages,
  Pencil,
  Star,
  Trash2,
} from 'lucide-react'
import { makerText } from '@/lib/maker-text'
import { site } from '@/lib/ui'
import { langs, type Lang } from '@/lib/types'
import {
  api,
  dateStr,
  Failure,
  host,
  Logo,
  Notice,
  shortNumber,
  SubmitButton,
  useAction,
  useStudio,
  type Submission,
} from './StudioCommon'
import s from './Studio.module.css'

type Action = 'approve' | 'retry' | 'reject' | 'feature' | 'unfeature' | 'hide' | 'delete'
type Confirm = 'reject' | 'hide' | 'delete'
export function StudioRow({
  tool,
  admin,
  audit,
  afterUpdate,
}: {
  tool: Submission
  admin: boolean
  audit: boolean
  afterUpdate: () => Promise<void>
}) {
  const { lang, t, href } = useStudio()
  const { busy, error, run, setError } = useAction()
  const [open, setOpen] = useState(audit)
  const [confirm, setConfirm] = useState<Confirm | null>(null)
  const [locale, setLocale] = useState<Lang>(tool.lang)
  const active = tool.status === 'published'
  const pending = tool.status === 'pending'
  const text = tool.copy[locale]
  const status = tool.translation
  const liveURL = href('tools/' + tool.slug)
  function review(action: Action, reason?: string) {
    void run(async () => {
      await api('review', { slug: tool.slug, revision: tool.revision, action, reason })
      setConfirm(null)
      await afterUpdate()
    })
  }
  function confirmAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!confirm) return
    const reason = String(new FormData(event.currentTarget).get('reason') || '').trim()
    if (confirm === 'reject' && !reason) {
      setError('INVALID_INPUT')
      return
    }
    review(confirm, reason)
  }
  return (
    <article className={s.row}>
      <div className={s.between}>
        <div className={s.identifier}>
          <Logo name={tool.name} logo={active || tool.logo?.startsWith('/brands/') ? tool.logo : undefined} />
          <div>
            <h3>{active ? <a href={liveURL}>{tool.name}</a> : tool.name}</h3>
            <small>
              {host(tool.url)} · {t(tool.category)} · {t(tool.pricing)}
            </small>
          </div>
        </div>
        <div className={s.chips}>
          {active && tool.featured && (
            <span className={s.badge} data-tone="wait">
              <Star size={13} />
              {t('featured')}
            </span>
          )}
          <span
            className={s.badge}
            data-tone={active ? 'ok' : pending ? 'wait' : tool.status === 'rejected' ? 'bad' : ''}
          >
            {t(tool.status)}
          </span>
          {active && (
            <span title={t('translation')} className={s.badge} data-tone={status === 'failed' ? 'bad' : ''}>
              <Languages size={13} />
              {t(status === 'pending' ? 'transPending' : status)}
            </span>
          )}
        </div>
      </div>
      {tool.reason && (
        <Notice>
          <strong>{t('feedback')}</strong>
          <p>{tool.reason}</p>
        </Notice>
      )}
      {!open && (
        <p lang={tool.lang} className={s.muted}>
          {tool.copy[tool.lang].tagline}
        </p>
      )}
      {active && (
        <div className={s.statGrid}>
          {(['views', 'clicks', 'saves'] as const).map((key) => (
            <div key={key}>
              <small>{t(key)}</small>
              <strong>{shortNumber(tool[key], lang)}</strong>
            </div>
          ))}
        </div>
      )}
      <div className={s.between}>
        <div className={s.actions}>
          <button
            type="button"
            className={s.button}
            aria-expanded={open}
            onClick={() => {
              setOpen(!open)
              setConfirm(null)
              setError(null)
            }}
            disabled={busy}
          >
            {t(open ? 'collapse' : pending && admin ? 'review' : 'details')}
            {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
          <a
            className={s.button}
            href={href('submit') + '?edit=' + encodeURIComponent(tool.slug) + (admin ? '&admin=1' : '')}
          >
            <Pencil size={14} />
            {t('edit')}
          </a>
          {active && (
            <a className={s.crumb} href={liveURL}>
              {t('view')}
              <ExternalLink size={14} />
            </a>
          )}
        </div>
        <time dateTime={tool.updatedAt}>
          {t('updatedAt')} · {dateStr(tool.updatedAt, lang)}
        </time>
      </div>
      {active && !admin && <ListingLinks slug={tool.slug} />}
      {open && (
        <div className={s.detail}>
          <div className={s.between}>
            {tool.owner && (
              <span className={s.muted}>
                {t('by')} · {tool.owner}
              </span>
            )}
            <div className={s.chips}>
              {langs.map((l) =>
                l === tool.lang || status === 'done' ? (
                  <button
                    type="button"
                    className={s.badge}
                    key={l}
                    data-tone={l === locale ? 'wait' : ''}
                    aria-pressed={locale === l}
                    onClick={() => setLocale(l)}
                  >
                    {t(l)}
                  </button>
                ) : null,
              )}
            </div>
          </div>
          <div className={s.stack} lang={locale}>
            <strong>{text.tagline}</strong>
            <p>{text.description}</p>
          </div>
          {!!tool.tags.length && (
            <div className={s.chips}>
              {tool.tags.map((tag) => (
                <span key={tag} className={s.badge}>
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div>
            <a className={s.link} href={tool.url} target="_blank" rel="noopener noreferrer nofollow ugc">
              {tool.url}
              <ExternalLink size={14} />
            </a>
          </div>
          {tool.logo?.startsWith('https://') && (
            <div>
              <a className={s.crumb} href={tool.logo} target="_blank" rel="noopener noreferrer nofollow ugc">
                {t('logo')} · {host(tool.logo)}
                <ExternalLink size={14} />
              </a>
            </div>
          )}
          {admin && (
            <>
              <Failure error={error} />
              {confirm ? (
                <form onSubmit={confirmAction} className={s.stack + ' ' + s.divider}>
                  {confirm === 'reject' ? (
                    <label className={s.field}>
                      {t('reason')}
                      <textarea autoFocus name="reason" required maxLength={1000} className={s.input} />
                    </label>
                  ) : (
                    <strong>{t(confirm === 'hide' ? 'confirmHide' : 'confirmDelete')}</strong>
                  )}
                  <div className={s.actions}>
                    <SubmitButton danger busy={busy} label={confirm} />
                    <button
                      type="button"
                      className={s.button}
                      onClick={() => setConfirm(null)}
                      disabled={busy}
                    >
                      {t('cancel')}
                    </button>
                  </div>
                </form>
              ) : (
                <div className={s.actions + ' ' + s.divider}>
                  {active ? (
                    <>
                      <button
                        className={s.button}
                        disabled={busy}
                        onClick={() => review(tool.featured ? 'unfeature' : 'feature')}
                      >
                        <Star size={15} />
                        {t(tool.featured ? 'unfeature' : 'feature')}
                      </button>
                      {status !== 'running' && (
                        <button className={s.button} disabled={busy} onClick={() => review('retry')}>
                          <Languages size={16} />
                          {t('retranslate')}
                        </button>
                      )}
                      <button className={s.button} disabled={busy} onClick={() => setConfirm('hide')}>
                        <EyeOff size={15} />
                        {t('hide')}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className={s.button + ' ' + s.primary}
                        disabled={busy}
                        onClick={() => review('approve')}
                      >
                        <Check size={16} />
                        {t(tool.status === 'hidden' ? 'restore' : 'approve')}
                      </button>
                      {pending && (
                        <button className={s.button} disabled={busy} onClick={() => setConfirm('reject')}>
                          {t('reject')}
                        </button>
                      )}
                    </>
                  )}
                  <button
                    className={s.button + ' ' + s.danger}
                    disabled={busy}
                    onClick={() => setConfirm('delete')}
                  >
                    <Trash2 size={14} />
                    {t('delete')}
                  </button>
                  {busy && (
                    <span role="status" className={s.muted}>
                      {t('working')}
                    </span>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </article>
  )
}

function ListingLinks({ slug }: { slug: string }) {
  const { lang, href } = useStudio()
  const m = makerText[lang]
  const [copied, setCopied] = useState<'link' | 'badge' | null>(null)
  const [manual, setManual] = useState('')
  const link = site + href('tools/' + encodeURIComponent(slug))
  const badge =
    '<a href="' +
    link +
    '" target="_blank" rel="noopener nofollow"><img src="' +
    site +
    '/listed.svg" width="150" height="44" alt="Listed on KKB.ai"></a>'
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])
  async function copy(kind: 'link' | 'badge') {
    const value = kind === 'link' ? link : badge
    setManual('')
    setCopied(null)
    try {
      await navigator.clipboard.writeText(value)
      setCopied(kind)
    } catch {
      setManual(value)
    }
  }
  return (
    <div className={s.detail}>
      <div className={s.between}>
        <img src="/listed.svg" width="150" height="44" alt="Listed on KKB.ai" loading="lazy" />
        <div className={s.actions}>
          <button type="button" className={s.button} aria-live="polite" onClick={() => void copy('link')}>
            {copied === 'link' ? (
              <>
                <Check size={15} />
                {m.copied}
              </>
            ) : (
              <>
                <Link2 size={15} />
                {m.copyLink}
              </>
            )}
          </button>
          <button type="button" className={s.button} aria-live="polite" onClick={() => void copy('badge')}>
            {copied === 'badge' ? (
              <>
                <Check size={15} />
                {m.copied}
              </>
            ) : (
              <>
                <CodeXml size={15} />
                {m.copyBadge}
              </>
            )}
          </button>
        </div>
      </div>
      <small>{m.optional}</small>
      {manual && (
        <label className={s.field}>
          <span role="status">{m.manual}</span>
          <textarea
            className={s.input}
            readOnly
            value={manual}
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      )}
    </div>
  )
}
