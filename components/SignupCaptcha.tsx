import { useEffect, useRef, useState } from 'react'
import { LoaderCircle, RefreshCw } from 'lucide-react'
import { api, useStudio } from './StudioCommon'
import type { Key } from './StudioText'
import s from './Studio.module.css'

type Challenge = { captchaId: string; image: string; expiresIn: number }
type Props = {
  busy: boolean
  focusOnLoad: boolean
  onChallenge: (id: string) => void
  onEdit: () => void
}

export function SignupCaptcha({ busy, focusOnLoad, onChallenge, onEdit }: Props) {
  const { t } = useStudio()
  const input = useRef<HTMLInputElement>(null)
  const [image, setImage] = useState('')
  const [issue, setIssue] = useState<Key | null>(null)
  const [version, setVersion] = useState(0)
  const loading = !image && !issue
  function normalize(input: HTMLInputElement) {
    input.value = input.value.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) - 0xfee0),
    )
  }

  useEffect(() => {
    // The standalone preview renders this form inside a disabled fieldset.
    if (input.current?.closest('fieldset[disabled]')) {
      setIssue('captchaPreview')
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    let expires: ReturnType<typeof setTimeout>
    const fail = (message: Key) => {
      setImage('')
      setIssue(message)
      onChallenge('')
    }
    async function load() {
      const started = Date.now()
      const timeout = setTimeout(() => {
        controller.abort()
        fail('captchaUnavailable')
      }, 15000)
      try {
        const challenge = await api<Challenge>('captcha', {}, signal)
        if (signal.aborted) return
        if (
          !challenge.captchaId ||
          !challenge.image?.startsWith('data:image/png;base64,') ||
          !Number.isFinite(challenge.expiresIn) ||
          challenge.expiresIn <= 0
        ) {
          return fail('captchaUnavailable')
        }
        const remaining = started + challenge.expiresIn * 1000 - Date.now()
        if (remaining <= 0) return fail('captchaExpired')
        setImage(challenge.image)
        onChallenge(challenge.captchaId)
        expires = setTimeout(() => fail('captchaExpired'), remaining)
      } catch (reason) {
        if (!signal.aborted) {
          if (reason === 'UNAUTHORIZED' || reason === 'NOT_FOUND') return fail('captchaReload')
          fail(reason === 'RATE_LIMITED' ? reason : 'captchaUnavailable')
        }
      } finally {
        clearTimeout(timeout)
      }
    }
    // Avoid creating a second challenge during Strict Mode's effect check.
    const start = setTimeout(load, 0)
    return () => {
      clearTimeout(start)
      clearTimeout(expires)
      controller.abort()
    }
  }, [version, onChallenge])

  useEffect(() => {
    if (image && (version > 0 || focusOnLoad)) input.current?.focus()
  }, [image, version, focusOnLoad])

  function refresh() {
    if (issue === 'captchaReload') return window.location.reload()
    onChallenge('')
    onEdit()
    setImage('')
    setIssue(null)
    setVersion((previous) => previous + 1)
  }

  return (
    <div className={s.field}>
      <div className={s.fieldHead}>
        <label htmlFor="captchaCode">{t('captchaLabel')}</label>
        <button type="button" className={s.crumb} disabled={loading || busy} onClick={refresh}>
          <RefreshCw size={14} aria-hidden="true" />
          {t(issue === 'captchaReload' ? 'reloadPage' : issue ? 'retry' : 'captchaRefresh')}
        </button>
      </div>
      <div className={s.captchaRow} aria-busy={loading}>
        <div className={s.captchaImage}>
          {image ? (
            <img
              src={image}
              width="200"
              height="64"
              alt={t('captchaLabel')}
              onError={() => {
                setIssue('captchaUnavailable')
                setImage('')
                onChallenge('')
              }}
            />
          ) : loading ? (
            <LoaderCircle className={s.spinner} size={18} aria-hidden="true" />
          ) : (
            '—'
          )}
        </div>
        <input
          ref={input}
          key={image ? version : 'empty'}
          type="text"
          name="captchaCode"
          id="captchaCode"
          className={s.input}
          required
          minLength={5}
          maxLength={5}
          pattern="[A-Za-z0-9]{5}"
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby="captchaHint"
          disabled={!image || busy}
          onCompositionEnd={(event) => normalize(event.currentTarget)}
          onChange={(event) => {
            if (!(event.nativeEvent as InputEvent).isComposing) normalize(event.currentTarget)
            onEdit()
          }}
          placeholder={t('captchaPlaceholder')}
          title={t('captchaHint')}
        />
      </div>
      <small id="captchaHint" role="status" className={issue ? s.captchaIssue : undefined}>
        {t(issue || (loading ? 'loading' : 'captchaHint'))}
      </small>
    </div>
  )
}
