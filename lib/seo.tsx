import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { langs, type Tool, type Lang } from './types'
import { names, site, repo } from './ui'
import { getTools } from './server/public'
export const tools = cache(getTools)
export function locale(s: string) {
  if (!langs.includes(s as Lang)) notFound()
  return s as Lang
}
import { localeTag, variants } from './discovery'
export const iso = localeTag
// Publication date of the bundled directory and guides, in the editorial timezone.
// Bump for a content release, never for an unrelated build or a page request.
export const editorialDate = '2026-12-24'
export function contentDate(rows: readonly Pick<Tool, 'updatedAt'>[]): string {
  const latest = rows.reduce(
    (time, { updatedAt }) => {
      const update = Date.parse(updatedAt ?? '')
      return update > time ? update : time
    },
    Date.parse(editorialDate + 'T00:00:00+08:00'),
  )
  return latest === Date.parse(editorialDate + 'T00:00:00+08:00')
    ? editorialDate
    : new Date(latest).toISOString()
}

function searchTitle(title: string) {
  const suffix = ' | KKB.ai'
  const length = (s: string) => new TextEncoder().encode(s).length
  if (length(title + suffix) <= 64) return title + suffix
  const name = title.split(' – ')[0]
  if (length(name + suffix) <= 64) return name + suffix
  let short = ''
  for (const { segment } of new Intl.Segmenter(undefined, {
    granularity: 'grapheme',
  }).segment(name)) {
    if (length(short + segment + '…' + suffix) > 64) break
    short += segment
  }
  return short.trimEnd() + '…' + suffix
}

function searchDescription(text: string) {
  const chars = Array.from(text.trim())
  if (chars.length <= 200) return chars.join('')
  const leading = chars.slice(0, 199).join('')
  const sentence = leading.match(/^.*(?:[。！？]|[.!?](?=\s))/u)?.[0]
  if (sentence && sentence.length >= 60) return sentence
  return leading.replace(/\s+[^\s]{0,18}$/u, '').trimEnd() + '…'
}

export function meta(
  l: Lang,
  path: string,
  title: string,
  summary: string,
  index = true,
  article = false,
  updated = editorialDate,
): Metadata {
  const url = site + '/' + l + path,
    clean = searchTitle(title),
    description = searchDescription(summary),
    image = site + '/share.png'
  return {
    metadataBase: new URL(site),
    title: clean,
    description,
    applicationName: 'KKB.ai',
    ...(index ? { other: { dateUpdate: updated } } : {}),
    alternates: {
      canonical: url,
      languages: variants(path),
      types: { 'application/rss+xml': site + '/feed.xml?lang=' + l },
    },
    robots: {
      index,
      follow: index,
      googleBot: {
        index,
        follow: index,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: article ? 'article' : 'website',
      siteName: 'KKB.ai',
      title: clean,
      url,
      description,
      locale: {
        en: 'en_US',
        ja: 'ja_JP',
        zh: 'zh_CN',
        'zh-tw': 'zh_TW',
        ko: 'ko_KR',
        fr: 'fr_FR',
        de: 'de_DE',
        ru: 'ru_RU',
        es: 'es_ES',
        pt: 'pt_BR',
      }[l],
      images: [{ url: image, width: 1200, height: 630, alt: 'KKB.ai' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: clean,
      description,
      images: [image],
    },
  }
}
export function itemlist(l: Lang, items: Tool[]) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: site + '/' + l + '/tools/' + p.slug,
    })),
  }
}
export function Schema({
  lang,
  path = '',
  data,
  trail = [],
}: {
  lang: Lang
  path?: string
  data: object
  trail?: [string, string][]
}) {
  const base = site + '/' + lang,
    brand = {
      '@type': 'Organization',
      '@id': site + '/#publisher',
      name: 'KKB.ai',
      url: site,
      logo: site + '/mark.svg',
      sameAs: [repo],
    }
  const web = {
    '@type': 'WebSite',
    '@id': site + '/#website',
    url: site,
    name: 'KKB.ai',
    inLanguage: Object.values(iso),
    publisher: { '@id': brand['@id'] },
  }
  const crumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [[names(lang).explore, ''], ...trail].map(([name, uri], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: base + uri,
    })),
  }
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      brand,
      web,
      ...(trail.length ? [crumb] : []),
      {
        '@id': base + path + '#main',
        url: base + path,
        inLanguage: iso[lang],
        ...data,
      },
    ],
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(json).replaceAll('<', '\\u003c'),
      }}
    />
  )
}
