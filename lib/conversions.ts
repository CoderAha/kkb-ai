import { categories, type Category, type Lang, type Price } from './types'

export const purposes = [...categories, 'alternatives', 'open-source', 'free', 'other'] as const
export type Purpose = (typeof purposes)[number]

export type SearchSegment = {
  lang: Lang
  purpose: Purpose
  category: Category | ''
  pricing: Price | ''
  searches: number
  misses: number
}

export type ConversionDay = {
  day: string
  visits: number
  compared: number
  outbound: number
  viaComparison: number
  searches: number
  misses: number
}

export type ConversionReport = {
  days: ConversionDay[]
  segments: SearchSegment[]
}

export function conversionTotals(days: ConversionDay[]) {
  const result = { visits: 0, compared: 0, outbound: 0, viaComparison: 0, searches: 0, misses: 0 }
  for (const row of days) {
    for (const key of Object.keys(result) as (keyof typeof result)[]) result[key] += row[key]
  }
  return result
}
