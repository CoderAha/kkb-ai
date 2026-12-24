'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, CircleCheck, LockKeyhole, LogIn, MailCheck, ShieldCheck, UserPlus } from 'lucide-react'
import type { Lang, User } from '@/lib/types'
import {
  api,
  Failure,
  Language,
  Load,
  Notice,
  Password,
  refresh,
  SubmitButton,
  track,
  useAction,
  useStudio,
  type Section,
} from './StudioCommon'
import { type Key } from './StudioText'
import { LoginGate, StudioSubmission } from './StudioSubmission'
import { StudioDashboard } from './StudioDashboard'
import { SignupCaptcha } from './SignupCaptcha'
import s from './Studio.module.css'

type Route = {
  section: Section
  token: string
  next: string
  tab: string
  edit: string
  adminEdit: boolean
  passwordChanged: boolean
}
function readRoute(lang: Lang, section: Section): Route {
  const current = new URL(window.location.href)
  const query = current.searchParams
  const params = new URLSearchParams(current.hash.slice(1))
  const verify = params.get('verify') || (section === 'verify' ? query.get('token') : '')
  const reset = params.get('reset') || (section === 'reset' ? query.get('token') : '')
  let next = ''
  const path = query.get('next')
  if (path && path.startsWith('/' + lang + '/')) {
    const target = new URL(path, current.origin)
    if (
      target.origin === current.origin &&
      !/^\/[^/]+\/(?:login|register|reset|verify)(?:\/|$)/.test(target.pathname)
    ) {
      next = target.pathname + target.search
    }
  }
  return {
    section: verify ? 'verify' : reset ? 'reset' : section,
    token: verify || reset || '',
    next,
    tab: query.get('tab') || '',
    edit: query.get('edit') || '',
    adminEdit: query.get('admin') === '1',
    passwordChanged: query.get('updated') === '1',
  }
}
// Demo mode never asks visitors for credentials. Connect a trusted API to unlock Studio.
export default function Studio({ lang, section }: { lang: Lang; section: Section }) {
  if (process.env.NEXT_PUBLIC_KKB_HAS_API === '1') return <StudioClient lang={lang} section={section} />
  const text = {
    'zh-tw': ['工作台預覽', '需要連接 API 才能登入和投稿。', '瀏覽工具'],
    ko: ['미리보기', '로그인 및 제출에는 API 연결이 필요합니다.', '도구 탐색'],
    fr: ['Aperçu', 'La connexion et les envois nécessitent une API.', 'Voir les outils'],
    de: ['Vorschau', 'Anmeldung und Einreichungen erfordern eine API.', 'Tools ansehen'],
    ru: ['Предпросмотр', 'Для входа и публикации требуется API.', 'Каталог'],
    es: ['Vista previa', 'Iniciar sesión y enviar productos requiere una API.', 'Ver herramientas'],
    pt: ['Prévia', 'Para entrar e enviar produtos, conecte uma API.', 'Ver ferramentas'],
    en: [
      'Studio preview',
      'Accounts and submissions require a connected API. Explore the public directory or visit the live service.',
      'Browse tools',
    ],
    zh: [
      '工作台预览',
      '登录和投稿需要连接后端。你可以浏览公开目录，或前往 KKB.ai 使用正式服务。',
      '浏览工具',
    ],
    ja: [
      '管理画面のプレビュー',
      'ログインや投稿には API の接続が必要です。公開版の一覧を閲覧するか、KKB.ai をご利用ください。',
      'ツールを見る',
    ],
  }[lang]
  const active = section === 'login' || section === 'register' || section === 'reset'
  return (
    <main className={s.shell}>
      <section className={s.auth}>
        <h1>{text[0]}</h1>
        <p className={s.intro}>{text[1]}</p>
        <div className={s.line}>
          <a className={s.button} href={'/' + lang}>
            {text[2]}
          </a>
          <a
            className={s.button + ' ' + s.primary}
            href={'https://kkb.ai/' + lang + (section === 'submit' ? '/submit' : '')}
            target="_blank"
            rel="noopener noreferrer"
          >
            KKB.ai ↗
          </a>
        </div>
      </section>
      {active && (
        <fieldset disabled style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
          <StudioClient lang={lang} section={section} />
        </fieldset>
      )}
    </main>
  )
}
function StudioClient({ lang, section }: { lang: Lang; section: Section }) {
  return (
    <Language.Provider value={lang}>
      <main className={s.shell}>
        <Content key={lang + section} section={section} />
      </main>
    </Language.Provider>
  )
}
function Content({ section }: { section: Section }) {
  const { lang } = useStudio()
  const [route, setRoute] = useState<Route | null>(null)
  useEffect(() => {
    const prepare = () => setRoute(readRoute(lang, section))
    prepare()
    const onReturn = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pageshow', onReturn)
    window.addEventListener('hashchange', prepare)
    window.addEventListener('popstate', prepare)
    return () => {
      window.removeEventListener('pageshow', onReturn)
      window.removeEventListener('hashchange', prepare)
      window.removeEventListener('popstate', prepare)
    }
  }, [lang, section])
  if (!route) return section === 'submit' ? <LoginGate forSubmit /> : <Load />
  if (route.section === 'dashboard' || route.section === 'admin')
    return <StudioDashboard admin={route.section === 'admin'} tab={route.tab} />
  if (route.section === 'submit') return <StudioSubmission edit={route.edit} adminEdit={route.adminEdit} />
  return <Auth key={route.section + route.token} route={route} />
}
function Auth({ route }: { route: Route }) {
  const { lang, href, t } = useStudio()
  const { busy, error, run, setError } = useAction()
  const [status, setStatus] = useState<'verified' | 'changed' | 'resetSent' | 'verifySent' | null>(null)
  const [email, setEmail] = useState('')
  const [captchaId, setCaptchaId] = useState('')
  const [attempt, setAttempt] = useState(0)
  const section = route.section
  const registering = section === 'register',
    login = section === 'login',
    verify = section === 'verify',
    reset = section === 'reset'
  const forgot = reset && !route.token
  const resend = verify && !route.token
  const next = route.next ? '?next=' + encodeURIComponent(route.next) : ''
  const signIn = href('login') + next
  const Icon = registering ? UserPlus : login ? LogIn : verify ? ShieldCheck : LockKeyhole
  const title: Key = registering
    ? 'register'
    : login
      ? 'welcome'
      : verify
        ? resend
          ? 'resend'
          : 'verify'
        : 'reset'
  const intro: Key | null = registering
    ? 'signUpMsg'
    : login
      ? 'signInMsg'
      : verify
        ? resend
          ? null
          : 'verifyMsg'
        : forgot
          ? 'forgotMsg'
          : 'resetMsg'
  const button: Key = registering
    ? 'register'
    : login
      ? 'login'
      : verify
        ? resend
          ? 'resend'
          : 'verify'
        : forgot
          ? 'sendReset'
          : 'reset'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (registering && !captchaId) return
    const form = new FormData(event.currentTarget)
    const password = String(form.get(login ? 'currentPassword' : 'password') || '')
    if ((registering || (reset && !forgot)) && password !== form.get('confirmPassword')) {
      setError('mismatch')
      return
    }
    void run(async () => {
      const address = email.trim()
      if (login || registering) {
        const captchaFields = registering
          ? { captchaId, captchaCode: String(form.get('captchaCode') || '').toUpperCase() }
          : {}
        const result = await api<{ user: User | null; needsVerification?: boolean }>(section, {
          email: address,
          password,
          lang,
          ...captchaFields,
        }).catch((reason) => {
          // A registration attempt can consume its code even if the response was lost.
          if (registering) {
            setCaptchaId('')
            setAttempt((n) => n + 1)
          }
          throw reason
        })
        track(registering ? 'sign_up' : 'login')
        if (result.needsVerification) {
          setStatus('verifySent')
          return
        }
        refresh()
        window.location.replace(route.next || href(result.user?.role === 'admin' ? 'admin' : 'dashboard'))
      } else if (verify) {
        if (resend) await api('resend', { email: address, lang })
        else await api('verify', { token: route.token })
        setStatus(resend ? 'verifySent' : 'verified')
      } else {
        if (forgot) await api('forgot', { email: address, lang })
        else await api('reset', { token: route.token, password })
        setStatus(forgot ? 'resetSent' : 'changed')
      }
    })
  }
  if (status) {
    const sent = status === 'verifySent' || status === 'resetSent'
    return (
      <section role="status" className={s.auth}>
        <div className={s.authHead}>
          <div className={s.heroIcon}>{sent ? <MailCheck /> : <CircleCheck />}</div>
          <h1>{sent ? t('checkEmail') : t(status)}</h1>
          {sent && <p className={s.muted}>{t(status)}</p>}
        </div>
        <a className={s.button + ' ' + s.primary} href={signIn}>
          {t('toLogin')}
          <ArrowRight size={16} />
        </a>
        {status === 'verifySent' && (
          <a className={s.link} href={href('verify') + next}>
            {t('resend')}
          </a>
        )}
      </section>
    )
  }
  return (
    <section className={s.auth}>
      <div className={s.authHead}>
        <span className={s.heroIcon}>
          <Icon size={24} />
        </span>
        <div>
          <h1>{t(title)}</h1>
          {intro && <p className={s.intro}>{t(intro)}</p>}
        </div>
      </div>
      <form className={s.fields} onSubmit={submit}>
        {login && route.passwordChanged && <Notice tone="success">{t('changed')}</Notice>}
        {(login || registering || forgot || resend) && (
          <label className={s.field}>
            {t('email')}
            <input
              type="email"
              className={s.input}
              autoComplete="email"
              autoCapitalize="none"
              required
              name="email"
              maxLength={254}
              value={email}
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        )}
        {login && (
          <div className={s.stack}>
            <Password title="password" name="currentPassword" />
            <div>
              <a className={s.crumb} href={href('reset')}>
                {t('forgotLink')}
              </a>
            </div>
          </div>
        )}
        {(registering || (reset && !forgot)) && (
          <>
            <Password name="password" title={registering ? 'password' : 'newPassword'} hint />
            <Password name="confirmPassword" title="confirmPassword" />
          </>
        )}
        {registering && (
          <SignupCaptcha
            key={attempt}
            busy={busy}
            focusOnLoad={attempt > 0}
            onChallenge={setCaptchaId}
            onEdit={() => {
              if (error === 'CAPTCHA_INVALID') setError(null)
            }}
          />
        )}
        {registering && (
          <label className={s.tick}>
            <input type="checkbox" required name="consent" />
            <span>
              {lang !== 'ja' && lang !== 'ko' && t('agree') + ' '}
              <a href={href('terms')} className={s.link} target="_blank" rel="noopener">
                {t('terms')}
              </a>
              {' ' + t('and') + ' '}
              <a href={href('privacy')} className={s.link} target="_blank" rel="noopener">
                {t('privacy')}
              </a>
              {lang === 'ja' && 'に' + t('agree')}
              {lang === 'ko' && '에 ' + t('agree')}
            </span>
          </label>
        )}
        <Failure error={error} />
        {(error === 'NEEDS_VERIFICATION' ||
          (error === 'INVALID_TOKEN' && verify) ||
          (error === 'MAIL_UNAVAILABLE' && registering)) && (
          <a href={href('verify') + next} className={s.link}>
            {t('resend')}
          </a>
        )}
        {error === 'INVALID_TOKEN' && reset && (
          <a href={href('reset') + next} className={s.link}>
            {t('sendReset')}
          </a>
        )}
        <fieldset className={s.submitAction} disabled={registering && !captchaId}>
          <SubmitButton label={button} busy={busy} full icon={<ArrowRight size={16} />} />
        </fieldset>
      </form>
      <div className={s.authFoot}>
        {login ? t('needAccount') : registering ? t('hasAccount') : null}
        <a className={s.link} href={login ? href('register') + next : signIn}>
          {t(login ? 'register' : registering ? 'login' : 'toLogin')}
        </a>
      </div>
    </section>
  )
}
