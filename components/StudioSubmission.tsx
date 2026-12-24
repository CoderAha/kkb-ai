import { returnPath } from '@/lib/search-filters'
import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, Lightbulb, LogIn, Send } from 'lucide-react'
import { makerText } from '@/lib/maker-text'
import { tr } from '@/lib/ui'
import { categories, langs, prices, type Category, type Lang, type Price, type User } from '@/lib/types'
import {
  api,
  Failure,
  host,
  Load,
  Logo,
  Notice,
  SubmissionConflict,
  SubmitButton,
  track,
  useAction,
  useStudio,
  type Data,
  type Submission,
} from './StudioCommon'
import { errorKey, type Key } from './StudioText'
import s from './Studio.module.css'

export function LoginGate({ forSubmit = false }: { forSubmit?: boolean }) {
  const { t, href, lang } = useStudio()
  const tt = tr(lang)
  const [target, setTarget] = useState(forSubmit ? href('submit') : href('dashboard'))
  useEffect(() => setTarget(returnPath(location.pathname + location.search, lang)), [lang])
  const next = '?next=' + encodeURIComponent(target)
  if (forSubmit)
    return (
      <div className={s.pitch}>
        <section className={s.stack}>
          <img src="/mark.svg" width="60" height="60" alt="" />
          <h1>{tt('Submit your product for free', '免费投递你的产品', '製品の掲載を無料で申請')}</h1>
          <p className={s.intro}>
            {tt(
              'We welcome AI and non-AI products. Tell us who your product helps and how. We review each submission individually. No backlink or badge required.',
              'AI 和非 AI 产品都欢迎。请说明产品能帮谁完成什么事。每份投稿都会单独审核，无需交换链接或在官网添加徽章。',
              'AI の有無は問いません。誰のどんな作業に役立つかを教えてください。編集部が一件ずつ審査します。相互リンクやバッジは不要です。',
            )}
          </p>
          <ol>
            <li>
              {tt(
                'Create an account and verify your email.',
                '用邮箱注册并完成验证。',
                'メールアドレスを登録し、認証します。',
              )}
            </li>
            <li>
              {tt(
                'Share your product name, website, pricing and one concrete use case.',
                '填写名称、官网、分类、收费方式，再举一个真实的使用例子。',
                '製品名、公式サイト、分類、料金体系、具体的な使用例を記入します。',
              )}
            </li>
            <li>
              {tt(
                'Approved listings are translated for publication in ten languages. Track views, saves and website clicks in your dashboard.',
                '审核通过后，产品介绍会翻译并以十种语言发布。工作台可查看浏览、收藏和官网点击。',
                '審査に通ると紹介文を翻訳し、10 言語で公開します。管理画面で閲覧数、保存数、公式サイトへのクリック数を確認できます。',
              )}
            </li>
          </ol>
          <div className={s.line}>
            <a className={s.link} href={href('categories')}>
              {tt('Browse categories', '浏览分类', 'カテゴリーを見る')}
            </a>{' '}
            ·{' '}
            <a className={s.link} href={href('terms')}>
              {tt('Submission rules', '投稿规则', '投稿ガイドライン')}
            </a>
          </div>
        </section>
        <section className={s.auth}>
          <span className={s.heroIcon}>
            <Send />
          </span>
          <div>
            <h2>{t('requiredLogin')}</h2>
            <p className={s.intro}>{t('submitLogin')}</p>
          </div>
          <a href={href('login') + next} className={s.button + ' ' + s.primary}>
            {t('login')}
            <ArrowRight size={16} />
          </a>
          <div className={s.authFoot}>
            {t('needAccount')}
            <a className={s.link} href={href('register') + next}>
              {t('register')}
            </a>
          </div>
        </section>
      </div>
    )
  return (
    <section className={s.auth}>
      <div className={s.authHead}>
        <span className={s.heroIcon}>
          <LogIn />
        </span>
        <div>
          <h1>{t('requiredLogin')}</h1>
          <p className={s.intro}>{t('signInMsg')}</p>
        </div>
      </div>
      <a href={href('login') + next} className={s.button + ' ' + s.primary}>
        {t('login')}
        <ArrowRight size={16} />
      </a>
      <div className={s.authFoot}>
        {t('needAccount')}
        <a className={s.link} href={href('register') + next}>
          {t('register')}
        </a>
      </div>
    </section>
  )
}
export function StudioSubmission({ edit, adminEdit }: { edit: string; adminEdit: boolean }) {
  const { lang, t, href } = useStudio()
  const [info, setInfo] = useState<{ user: User | null; tool?: Submission } | null>(null)
  const [error, setError] = useState<Key | null>(null)
  const [done, setDone] = useState<'sent' | 'unchanged' | null>(null)
  useEffect(() => {
    const ctl = new AbortController()
    const load = async () => {
      if (edit) {
        const data = await api<Data>(adminEdit ? 'admin' : 'dashboard', undefined, ctl.signal)
        const tool = data.tools.find((item) => item.slug === edit)
        if (!tool) throw 'NOT_FOUND'
        setInfo({ user: data.user, tool })
      } else setInfo(await api<{ user: User | null }>('me', undefined, ctl.signal))
    }
    load().catch((e) => {
      if (!ctl.signal.aborted) setError(errorKey(e))
    })
    return () => ctl.abort()
  }, [edit, adminEdit])
  const destination = adminEdit ? 'admin' : 'dashboard'
  if (error === 'UNAUTHORIZED' || (info && !info.user)) return <LoginGate forSubmit />
  if (error)
    return (
      <div className={s.stack}>
        <Failure error={error} />
        <div className={s.line}>
          <a href={href('dashboard')} className={s.button}>
            {t('dashboard')}
          </a>
          <button className={s.button} onClick={() => location.reload()}>
            {t('retry')}
          </button>
        </div>
      </div>
    )
  if (!info) return edit ? <Load /> : <LoginGate forSubmit />
  if (done)
    return (
      <section className={s.auth} role="status">
        <span className={s.heroIcon}>
          <Check />
        </span>
        {done === 'unchanged' && info.tool ? (
          <div className={s.stack}>
            <h1>{t('published')}</h1>
            <p>{makerText[lang].unchanged}</p>
            <a href={href('tools/' + info.tool.slug)} className={s.link}>
              {t('view')}
            </a>
          </div>
        ) : (
          <div>
            <h1>{t('sent')}</h1>
            <p className={s.intro}>
              {info.tool?.status === 'published'
                ? makerText[lang].sentDraft
                : t(adminEdit ? 'queueHint' : 'sentMsg')}
            </p>
          </div>
        )}
        <a className={s.button + ' ' + s.primary} href={href(destination)}>
          {t(destination)}
          <ArrowRight size={16} />
        </a>
        <a href={href('submit')} className={s.link}>
          {t('newSubmit')}
        </a>
      </section>
    )
  return (
    <SubmissionForm
      tool={info.tool}
      back={destination}
      onDone={(unchanged) => {
        setDone(unchanged ? 'unchanged' : 'sent')
        window.scrollTo(0, 0)
      }}
    />
  )
}

function parseTags(value: string) {
  return Array.from(
    new Set(
      value
        .split(/[,，、]/)
        .map((v) => v.trim())
        .filter(Boolean),
    ),
  )
}
function SubmissionForm({
  tool,
  back,
  onDone,
}: {
  tool?: Submission
  back: 'dashboard' | 'admin'
  onDone: (unchanged: boolean) => void
}) {
  const { lang, t, href } = useStudio()
  const { busy, run, error, setError } = useAction()
  const [conflict, setConflict] = useState<SubmissionConflict | null>(null)
  const m = makerText[lang]
  const version = tool?.draft ?? tool
  const [source, setSource] = useState<Lang>(version?.lang || lang)
  const [category, setCategory] = useState<Category | ''>(version?.category || '')
  const [pricing, setPricing] = useState<Price | ''>(version?.pricing || '')
  const [name, setName] = useState(version?.name || '')
  const [url, setUrl] = useState(version?.url || '')
  const [logo, setLogo] = useState(version?.logo?.startsWith('https://') ? version.logo : '')
  const [tagline, setTagline] = useState(version?.copy[source]?.tagline || '')
  const [description, setDescription] = useState(version?.copy[source]?.description || '')
  const [tags, setTags] = useState(version?.tags.join(', ') || '')
  const tagList = parseTags(tags)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setConflict(null)
    if (tagList.length > 10 || tagList.some((tag) => tag.length > 40)) {
      setError('badTags')
      return
    }
    if (!name.trim() || tagline.trim().length < 3 || description.trim().length < 10) {
      setError('INVALID_INPUT')
      return
    }
    if (!/^https?:\/\//i.test(url.trim()) || (logo.trim() && !/^https:\/\//i.test(logo.trim()))) {
      setError('INVALID_URL')
      return
    }
    void run(async () => {
      try {
        const result = await api<{ slug: string; unchanged?: boolean }>('submit', {
          slug: tool?.slug,
          revision: tool?.revision,
          name: name.trim(),
          url: url.trim(),
          logo: logo.trim() || undefined,
          category,
          pricing,
          tags: tagList,
          lang: source,
          tagline: tagline.trim(),
          description: description.trim(),
        })
        if (!tool) track('submit_tool')
        onDone(result.unchanged === true)
      } catch (err) {
        if (!(err instanceof SubmissionConflict)) throw err
        setConflict(err)
      }
    })
  }
  return (
    <>
      <div className={s.stack}>
        <div>
          <a className={s.crumb} href={href(back)}>
            <ArrowLeft size={15} />
            {t(back)}
          </a>
        </div>
        <div>
          <h1>{t(tool ? 'edit' : 'submit')}</h1>
          <p className={s.intro}>{t('submitMsg')}</p>
        </div>
      </div>
      <div className={s.split}>
        <form className={s.sheet} onSubmit={submit}>
          {tool?.status === 'published' && <Notice>{m.recheck}</Notice>}
          {tool?.draft && (
            <div className={s.chips}>
              <strong>{m.draft}</strong>
              <span className={s.badge}>{t(tool.draft.status)}</span>
            </div>
          )}
          {(tool?.draft?.reason || tool?.reason) && (
            <Notice>
              <strong>{t('feedback')}</strong>
              <p>{tool?.draft?.reason || tool?.reason}</p>
            </Notice>
          )}
          <div className={s.formColumns}>
            <label className={s.field}>
              {t('name')}
              <input
                className={s.input}
                name="name"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('nameHint')}
              />
            </label>
            <label className={s.field}>
              {t('lang')}
              <select
                className={s.input}
                name="lang"
                required
                value={source}
                onChange={(e) => setSource(e.target.value as Lang)}
              >
                {langs.map((v) => (
                  <option value={v} key={v}>
                    {t(v)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className={s.field}>
            {t('website')}
            <input
              className={s.input}
              autoCapitalize="none"
              spellCheck={false}
              type="url"
              name="url"
              required
              maxLength={2048}
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                if (conflict?.code !== 'CONFLICT') setConflict(null)
              }}
              placeholder="https://example.com"
            />
          </label>
          <label className={s.field}>
            <span className={s.fieldHead}>
              {t('logo')}
              <small>{t('optional')}</small>
            </span>
            <input
              className={s.input}
              autoCapitalize="none"
              spellCheck={false}
              type="url"
              name="logo"
              maxLength={2048}
              value={logo}
              onChange={(e) => setLogo(e.target.value)}
              placeholder="https://example.com/logo.png"
            />
          </label>
          <div className={s.formColumns}>
            <label className={s.field}>
              {t('category')}
              <select
                className={s.input}
                name="category"
                value={category}
                required
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                <option value="" disabled>
                  {t('choose')}
                </option>
                {categories.map((v) => (
                  <option key={v} value={v}>
                    {t(v)}
                  </option>
                ))}
              </select>
            </label>
            <label className={s.field}>
              {t('price')}
              <select
                className={s.input}
                name="pricing"
                value={pricing}
                required
                onChange={(e) => setPricing(e.target.value as Price)}
              >
                <option value="" disabled>
                  {t('choose')}
                </option>
                {prices.map((v) => (
                  <option key={v} value={v}>
                    {t(v)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className={s.field}>
            <span className={s.fieldHead}>
              {t('tagline')}
              <small>{tagline.length} / 200</small>
            </span>
            <input
              className={s.input}
              lang={source}
              name="tagline"
              value={tagline}
              required
              minLength={3}
              maxLength={200}
              placeholder={t('taglineHint')}
              onChange={(e) => setTagline(e.target.value)}
            />
          </label>
          <label className={s.field}>
            <span className={s.fieldHead}>
              {t('description')}
              <small>{description.length} / 3000</small>
            </span>
            <textarea
              className={s.input}
              lang={source}
              name="description"
              value={description}
              required
              rows={6}
              minLength={10}
              maxLength={3000}
              placeholder={t('descHint')}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
          <label className={s.field}>
            <span className={s.fieldHead}>
              {t('tags')}
              <small>{t('optional')}</small>
            </span>
            <input
              className={s.input}
              name="tags"
              value={tags}
              placeholder={t('tagsHint')}
              maxLength={500}
              onChange={(e) => setTags(e.target.value)}
            />
          </label>
          <label className={s.tick}>
            <input type="checkbox" required name="rights" />
            {t('rights')}
          </label>
          {conflict && (
            <Notice tone="error">
              {m[conflict.code]}{' '}
              {conflict.code === 'ALREADY_LISTED' && (
                <a
                  className={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={href('tools/' + conflict.slug)}
                >
                  {t('view')}
                </a>
              )}
              {conflict.code === 'DUPLICATE_OWN' && (
                <a
                  className={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={href('submit') + '?edit=' + conflict.slug}
                >
                  {t('edit')}
                </a>
              )}
              {conflict.code === 'CONFLICT' && tool && (
                <a
                  className={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={href('submit') + '?edit=' + tool.slug + (back === 'admin' ? '&admin=1' : '')}
                >
                  {m.latest}
                </a>
              )}
            </Notice>
          )}
          <Failure error={error} />
          <div className={s.actions}>
            <SubmitButton label="send" busy={busy} icon={<Send size={16} />} />
            <a href={href(back)} className={s.button}>
              {t('cancel')}
            </a>
          </div>
        </form>
        <aside className={s.aside}>
          <div className={s.sheet}>
            <div className={s.asideTitle}>
              <Eye size={17} />
              {t('preview')}
            </div>
            <div className={s.preview}>
              <div className={s.identifier}>
                <Logo
                  name={name}
                  logo={version?.logo?.startsWith('/brands/') && !logo ? version.logo : undefined}
                />
                <div>
                  <h3>{name || t('name')}</h3>
                  <small>{host(url) || 'example.com'}</small>
                </div>
              </div>
              <p lang={source}>{tagline || t('taglineHint')}</p>
              <div className={s.chips}>
                <span className={s.badge}>{t(category || 'category')}</span>
                <span className={s.badge} data-tone="wait">
                  {t(pricing || 'price')}
                </span>
                {tagList.slice(0, 3).map((tag) => (
                  <span className={s.badge} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={s.sheet}>
            <div className={s.asideTitle}>
              <Lightbulb size={17} />
              {t('rules')}
            </div>
            <ol>
              <li>{t('ruleUrl')}</li>
              <li>{t('ruleCopy')}</li>
              <li>{t('ruleLang')}</li>
            </ol>
          </div>
        </aside>
      </div>
    </>
  )
}
