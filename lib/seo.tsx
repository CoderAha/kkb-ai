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
export const iso = { zh: 'zh-Hans', en: 'en', ja: 'ja' }
export function meta(
  l: Lang,
  path: string,
  title: string,
  description: string,
  index = true,
  article = false,
): Metadata {
  const url = site + '/' + l + path,
    clean = title + ' | KKB.ai',
    image = site + '/share.png'
  return {
    metadataBase: new URL(site),
    title: clean,
    description,
    applicationName: 'KKB.ai',
    alternates: {
      canonical: url,
      languages: {
        en: site + '/en' + path,
        'zh-Hans': site + '/zh' + path,
        ja: site + '/ja' + path,
        'x-default': site + '/en' + path,
      },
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
      locale: { en: 'en_US', ja: 'ja_JP', zh: 'zh_CN' }[l],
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
