'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Mail, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { Lang } from '@/lib/types'
import { weeklyText } from '@/lib/weekly-text'
import { names } from '@/lib/ui'
import { Language, api } from './StudioCommon'
import { errorKey, translate } from './StudioText'
import { SignupCaptcha } from './SignupCaptcha'
import s from './Weekly.module.css'

type LinkAction = { action: 'confirm' | 'unsubscribe'; token: string }
type Result = 'sent' | 'confirmed' | 'removed'

export function WeeklySignup({ lang, enabled, preview }: { lang: Lang; enabled: boolean; preview: boolean }) {
  const t = weeklyText[lang],
    common = translate(lang)
  const [link, setLink] = useState<LinkAction | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  const [consent, setConsent] = useState(false)
  const [challenge, setChallenge] = useState('')
  const [attempt, setAttempt] = useState(0)
  const box = useRef<HTMLElement>(null)
  const locked = useRef(false)
  useEffect(() => {
    if (preview) return
    const inspect = () => {
      const hash = new URLSearchParams(location.hash.slice(1))
      const action = hash.has('unsubscribe') ? 'unsubscribe' : hash.has('confirm') ? 'confirm' : null
      if (!action) return
      const token = hash.get(action) || ''
      history.replaceState(history.state, '', location.pathname + location.search + '#subscribe')
      setResult(null)
      if (/^[\w-]{43}$/.test(token)) {
        setLink({ action, token })
        setFailure('')
      } else {
        setLink(null)
        setFailure(t.invalid)
      }
      requestAnimationFrame(() => box.current?.scrollIntoView({ block: 'center' }))
    }
    inspect()
    window.addEventListener('hashchange', inspect)
    return () => window.removeEventListener('hashchange', inspect)
  }, [preview, t.invalid])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (preview || locked.current || result || (!link && (!enabled || !challenge || !consent))) return
    const form = new FormData(e.currentTarget)
    const data = link || {
      action: 'subscribe',
      lang,
      email: form.get('email'),
      consent,
      captchaId: challenge,
      captchaCode: form.get('captchaCode'),
    }
    locked.current = true
    setBusy(true)
    setFailure('')
    try {
      await api('weekly', data)
      setResult(link ? (link.action === 'confirm' ? 'confirmed' : 'removed') : 'sent')
      setLink(null)
    } catch (err) {
      const code = errorKey(err)
      setFailure(code === 'INVALID_TOKEN' ? t.invalid : common(code))
      if (!link) {
        setAttempt((i) => i + 1)
        setChallenge('')
      }
      if (code === 'INVALID_TOKEN') setLink(null)
    } finally {
      locked.current = false
      setBusy(false)
    }
  }
  return (
    <section ref={box} id="subscribe" className={s.signup}>
      <div>
        <Mail size={23} aria-hidden />
        <h2>{link ? t[link.action] : t.signup}</h2>
        <p>{link?.action === 'confirm' ? t.confirmHint : t.privacy}</p>
        <Link href={'/' + lang + '/privacy'} prefetch={false}>
          {names(lang).privacy}
        </Link>
      </div>
      <div>
        {result ? (
          <p role="status" className={s.done}>
            {t[result]}
          </p>
        ) : !link && !enabled ? (
          <p>
            {t.preview} <a href={'/feed.xml?lang=' + lang}>RSS</a>
          </p>
        ) : (
          <form method="post" action="/api/weekly" onSubmit={submit} aria-busy={busy}>
            {!link && (
              <>
                <label htmlFor="digest-mail">{t.email}</label>
                <input
                  type="email"
                  id="digest-mail"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  disabled={busy}
                  placeholder="name@example.com"
                />
                <label className={s.consent}>
                  <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    required
                    disabled={busy}
                    onChange={(e) => {
                      setConsent(e.target.checked)
                      setChallenge('')
                      setFailure('')
                    }}
                  />
                  {t.consent}
                </label>
                {consent && (
                  <Language.Provider value={lang}>
                    <SignupCaptcha
                      key={attempt}
                      busy={busy}
                      focusOnLoad={attempt > 0}
                      onChallenge={setChallenge}
                      onEdit={() => setFailure('')}
                    />
                  </Language.Provider>
                )}
              </>
            )}
            <button type="submit" className="yellow" disabled={busy || (!link && (!consent || !challenge))}>
              {busy ? common('working') : link ? t[link.action] : t.subscribe}
              <ArrowRight size={16} aria-hidden />
            </button>
          </form>
        )}
        {failure && (
          <p role="alert" className={s.error}>
            {failure}
          </p>
        )}
      </div>
    </section>
  )
}
