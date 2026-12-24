import { getTools } from './server/public'
import { langs, type Lang, type Tool } from './types'
import { site } from './ui'

export const localeTag: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-Hans',
  'zh-tw': 'zh-Hant',
  ko: 'ko',
  ja: 'ja',
  fr: 'fr',
  de: 'de',
  ru: 'ru',
  es: 'es',
  pt: 'pt-BR',
}
export const localURL = (lang: Lang, suffix = '') => site + '/' + lang + suffix
export const toolURL = (lang: Lang, slug: string) => localURL(lang, '/tools/' + encodeURIComponent(slug))
export const guideURL = (lang: Lang, slug: string) => localURL(lang, '/guides/' + encodeURIComponent(slug))
export function variants(path: string) {
  return Object.fromEntries([
    ...langs.map((lang) => [localeTag[lang], localURL(lang, path)]),
    ['x-default', localURL('en', path)],
  ])
}
export function language(req: Request) {
  const code = new URL(req.url).searchParams.get('lang')
  return langs.find((l) => l === code)
}
export function machineHeaders(mime: string, lang?: Lang) {
  return {
    'Content-Type': mime + '; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    ...(lang ? { 'Content-Language': localeTag[lang] } : {}),
  }
}
export function plain(text: string) {
  return text
    .replace(/[\u0000-\u001f\u007f\ufffe\uffff]/gu, ' ')
    .replace(/[\uD800-\uDFFF]/gu, '\uFFFD')
    .replace(/\S+@[^\s@]+\.[^\s@]+/gu, '[email omitted]')
    .replace(/\s+/gu, ' ')
    .trim()
}
export function md(text: string) {
  return plain(text).replace(/[\\[\]*_<>{|}\x60#]/gu, '\\$&')
}
export function xml(text: string) {
  return plain(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
function publicLink(raw: string) {
  try {
    const url = new URL(raw)
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.pathname.match(/@|%40/i)
    )
      return
    return url.origin + url.pathname
  } catch {
    return
  }
}
function isoDate(value?: string) {
  if (!value || !Number.isFinite(Date.parse(value))) return
  // Day precision is intentional for an editorial batch without a per-tool clock time.
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : new Date(value).toISOString()
}
type PublishedTool = Tool & { publishedAt?: string; updatedAt?: string }

// Keep all machine endpoints on the same positive field list. Neither an admin response
// nor a future field added to a tool can accidentally become public through object spread.
export function projectListing(tool: PublishedTool) {
  const copy = Object.fromEntries(
    langs.map((lang) => [
      lang,
      {
        tagline: plain(tool.copy[lang].tagline),
        description: plain(tool.copy[lang].description),
      },
    ]),
  ) as Record<Lang, { tagline: string; description: string }>
  return {
    slug: tool.slug,
    name: plain(tool.name),
    category: tool.category,
    pricing: tool.pricing,
    tags: tool.tags.map(plain),
    website: publicLink(tool.url),
    pages: Object.fromEntries(langs.map((l) => [l, toolURL(l, tool.slug)])),
    copy,
    publishedAt: isoDate(tool.publishedAt),
    updatedAt: isoDate(tool.updatedAt),
  }
}
export async function directory() {
  const tools = await getTools()
  return tools.filter((tool) => /^[a-z0-9][a-z0-9_-]*$/.test(tool.slug)).map(projectListing)
}
