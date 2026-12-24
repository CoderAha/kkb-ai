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
  const m = makerText[lang]
  const draft = tool.draft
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
          {draft && (
            <span
              className={s.badge}
              data-tone={draft.status === 'pending' && draft.translation !== 'failed' ? 'wait' : 'bad'}
            >
              {m.draft} ·{' '}
              {t(
                draft.translation === 'failed' || draft.translation === 'running'
                  ? draft.translation
                  : draft.status,
              )}
            </span>
          )}
          {active && !draft && (
            <span title={t('translation')} className={s.badge} data-tone={status === 'failed' ? 'bad' : ''}>
              <Languages size={13} />
              {t(status === 'pending' ? 'transPending' : status)}
            </span>
          )}
        </div>
      </div>
      {draft?.reason && (
        <Notice>
          <strong>
            {m.draft} · {t('feedback')}
          </strong>
          <p>{draft.reason}</p>
        </Notice>
      )}
      {tool.reason && tool.reason !== draft?.reason && (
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
            {t(open ? 'collapse' : (pending || draft?.status === 'pending') && admin ? 'review' : 'details')}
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
      {open && draft && <DraftPanel tool={tool} admin={admin} afterUpdate={afterUpdate} />}
      {open && (
        <div className={s.detail}>
          {draft && (
            <h3>
              {active ? m.live : t(tool.status)} · {tool.name}
            </h3>
          )}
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
          {admin && !(draft && audit) && (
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
                      {status !== 'running' && draft?.status !== 'pending' && (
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

function DraftPanel({
  tool,
  admin,
  afterUpdate,
}: {
  tool: Submission
  admin: boolean
  afterUpdate: () => Promise<void>
}) {
  const { lang, t } = useStudio()
  const { busy, error, run, setError } = useAction()
  const [confirm, setConfirm] = useState(false)
  const m = makerText[lang]
  const draft = tool.draft
  if (!draft) return null
  const { name, url, logo, pricing, category, tags } = draft
  const content = draft.copy[draft.lang]
  const pending = draft.status === 'pending'
  const review = (action: 'approve' | 'retry' | 'reject' | 'withdraw', reason?: string) => {
    const { slug, revision } = tool
    void run(async () => {
      if (action === 'withdraw') await api('submit', { slug, revision, withdraw: true })
      else await api('review', { slug, revision, draft: true, action, reason })
      setConfirm(false)
      await afterUpdate()
    })
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const reason = String(new FormData(event.currentTarget).get('reason') || '').trim()
    if (admin && !reason) {
      setError('INVALID_INPUT')
      return
    }
    review(admin ? 'reject' : 'withdraw', reason)
  }
  return (
    <section className={s.detail} aria-label={m.draft}>
      <div className={s.between}>
        <h3>
          {m.draft} · {name}
        </h3>
        <time dateTime={draft.updatedAt}>{dateStr(draft.updatedAt, lang)}</time>
      </div>
      <div className={s.chips}>
        <span className={s.badge} data-tone={pending ? 'wait' : 'bad'}>
          {t(draft.status)}
        </span>
        {draft.translation !== 'pending' && (
          <span className={s.badge} data-tone={draft.translation === 'failed' ? 'bad' : 'wait'}>
            {t(draft.translation)}
          </span>
        )}
        <small>
          {t(draft.lang)} · {t(category)} · {t(pricing)}
        </small>
      </div>
      {content && (
        <div className={s.stack} lang={draft.lang}>
          <strong>{content.tagline}</strong>
          <p>{content.description}</p>
        </div>
      )}
      {!!tags.length && (
        <div className={s.chips}>
          {tags.map((tag) => (
            <span key={tag} className={s.badge}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <div>
        <a className={s.link} href={url} target="_blank" rel="noopener noreferrer nofollow ugc">
          {url}
          <ExternalLink size={14} />
        </a>
      </div>
      {logo?.startsWith('https://') && (
        <div>
          <a className={s.crumb} href={logo} target="_blank" rel="noopener noreferrer nofollow ugc">
            {t('logo')} · {logo}
            <ExternalLink size={14} />
          </a>
        </div>
      )}
      {tool.status === 'published' && <small>{m.recheck}</small>}
      <Failure error={error} />
      {confirm ? (
        <form onSubmit={submit} className={s.stack}>
          {admin ? (
            <label className={s.field}>
              {t('reason')}
              <textarea autoFocus name="reason" required maxLength={1000} className={s.input} />
            </label>
          ) : (
            <strong>{m.confirmWithdraw}</strong>
          )}
          <div className={s.actions}>
            <SubmitButton danger busy={busy} label={admin ? 'reject' : 'confirm'} />
            <button type="button" className={s.button} onClick={() => setConfirm(false)} disabled={busy}>
              {t('cancel')}
            </button>
          </div>
        </form>
      ) : (
        <div className={s.actions}>
          {admin && pending && (
            <button
              type="button"
              className={s.button + ' ' + s.primary}
              disabled={busy || draft.translation === 'running'}
              onClick={() => review(draft.translation === 'failed' ? 'retry' : 'approve')}
            >
              <Check size={16} />
              {draft.translation === 'failed' ? t('retranslate') : m.approveDraft}
            </button>
          )}
          {((admin && pending) || (!admin && tool.status === 'published')) && (
            <button type="button" className={s.button} disabled={busy} onClick={() => setConfirm(true)}>
              {admin ? t('reject') : m.withdraw}
            </button>
          )}
          {busy && (
            <span role="status" className={s.muted}>
              {t('working')}
            </span>
          )}
        </div>
      )}
    </section>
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
