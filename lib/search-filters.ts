import { categories, prices, type Category, type Lang } from './types'
import { fields, validChoice, type Choices } from './access-ui'
import { tag } from './channel-labels'

const orders = ['auto', 'picks', 'top', 'new', 'az'] as const
export type Order = (typeof orders)[number]
export type Filters = Choices & {
  q: string
  cat: string
  price: string
  sort: Order
  list: boolean
}

// Only retain short public search terms in shareable URLs. Private-looking inputs
// still work as local filters, without landing in history or a sign-in redirect.
export function safeSearch(text: string) {
  const check = text.normalize('NFKC')
  if (
    /[@<>=&\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]|:\/{2}|(?:javascript|data|vbscript):/i.test(
      check,
    ) ||
    /(?:\d[\s().+-]*){8}|[a-z0-9_-]{28,}|\b(?:sk[-_]|gh[pousr]_|bearer\s|password\b|token\b|api[_ -]?key\b)|密码|密碼|验证码|驗證碼|認証コード|인증번호|\b(?:otp|passcode|pin|verification code)\b|^\s*\d{4,}\s*$/i.test(
      check,
    )
  )
    return ''
  return text.slice(0, 96).trim()
}

export function readFilters(url: URL, category?: Category, rank = false): Filters {
  const get = (key: string) => {
    const values = url.searchParams.getAll(key)
    return values.length === 1 ? values[0] : ''
  }
  return {
    q: safeSearch(get('q')),
    ...Object.fromEntries(fields.flatMap((key) => (validChoice(key, get(key)) ? [[key, get(key)]] : []))),
    cat: category || categories.find((k) => k === get('cat')) || '',
    price: prices.find((k) => k === get('price')) || '',
    sort: rank ? 'top' : orders.find((k) => k === get('sort')) || 'auto',
    list: rank ? get('view') !== 'grid' : get('view') === 'list',
  }
}

export function filterUrl(url: URL, filters: Filters, category?: Category, rank = false) {
  const next = new URL(url.href)
  const params = next.searchParams
  function put(key: string, value: string) {
    if (value) params.set(key, value)
    else params.delete(key)
  }
  put('q', safeSearch(filters.q))
  put('cat', category ? '' : filters.cat)
  put('price', filters.price)
  for (const key of fields) {
    const v = filters[key] || ''
    put(key, validChoice(key, v) ? v : '')
  }
  put('sort', rank || filters.sort === 'auto' ? '' : filters.sort)
  put('view', filters.list === rank ? '' : filters.list ? 'list' : 'grid')
  for (const key of [...params.keys()]) {
    if (['q', 'cat', 'price', 'sort', 'view', ...fields].includes(key)) continue
    if (!isCampaign(params, key)) params.delete(key)
  }
  if (next.hash && !['#top', '#main'].includes(next.hash)) next.hash = ''
  return next.href
}

function isCampaign(params: URLSearchParams, key: string) {
  return (
    ['utm_source', 'ref', 'via', 'source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].includes(
      key,
    ) &&
    params.getAll(key).length === 1 &&
    !!tag(params.get(key) || '')
  )
}

// Carry public directory choices across sign-in, never a raw URL or another auth flow.
export function returnPath(path: string | null, lang: Lang, destination: Lang = lang) {
  if (!path?.startsWith('/' + lang)) return ''
  const url = new URL(path, 'https://kkb.ai')
  const home = '/' + lang
  if (url.origin !== 'https://kkb.ai' || !(url.pathname === home || url.pathname.startsWith(home + '/')))
    return ''
  if (/^\/[^/]+\/(?:login|register|reset|verify)(?:\/|$)/.test(url.pathname)) return ''
  const params = url.searchParams
  for (const key of [...params.keys()]) {
    if (isCampaign(params, key)) continue
    const v = params.get(key) || ''
    if (
      params.getAll(key).length === 1 &&
      (validChoice(key, v) ||
        (key === 'week' && v === 'previous') ||
        (key === 'q' && !!v && safeSearch(v) === v) ||
        (['cat', 'price', 'sort', 'view', 'tab', 'edit', 'admin'].includes(key) &&
          /^[a-z0-9-]{1,90}$/.test(v)) ||
        (key === 'tools' && /^[a-z0-9-]{1,90}(,[a-z0-9-]{1,90}){0,2}$/.test(v)))
    )
      continue
    params.delete(key)
  }
  return '/' + destination + url.pathname.slice(home.length) + url.search
}
