import type { Tool } from './types'

const day = 86_400_000
const date = (timestamp: number) => new Date(timestamp).toISOString().slice(0, 10)

// kkb_metrics.day is UTC. Use the same calendar for dated listings, favorites and digest issues.
export function weeklyWindow(now = new Date(), previous = false) {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const monday = today - ((now.getUTCDay() + 6) % 7) * day
  const end = previous ? monday : today + day
  return {
    from: date(previous ? monday - 7 * day : monday),
    until: date(end),
    through: date(end - day),
    hotFrom: date(end - 7 * day),
  }
}

export type WeeklyPeriod = ReturnType<typeof weeklyWindow>
export type WeekStat = { slug: string; clicks: number; saves: number }
export type Ranked = { product: Tool; clicks: number; saves: number; score: number }

export function weeklyLists(items: readonly Tool[], period: WeeklyPeriod, metrics: readonly WeekStat[]) {
  const bySlug = new Map(metrics.map((m) => [m.slug, m]))
  const popular: Ranked[] = []
  const fresh: Ranked[] = []
  for (const product of items) {
    const counts = bySlug.get(product.slug)
    const clicks = Number(counts?.clicks || 0),
      saves = Number(counts?.saves || 0)
    const item = { product, clicks, saves, score: clicks + saves * 2 }
    if (item.score > 0) popular.push(item)
    const day = product.publishedAt?.slice(0, 10)
    if (day && day >= period.from && day < period.until) fresh.push(item)
  }
  const byScore = (a: Ranked, b: Ranked) =>
    b.score - a.score || b.clicks - a.clicks || a.product.slug.localeCompare(b.product.slug)
  popular.sort(byScore)
  fresh.sort((a, b) => b.product.publishedAt!.localeCompare(a.product.publishedAt!) || byScore(a, b))
  return { period, fresh, popular }
}

export function demoWeekly(items: readonly Tool[], previous: boolean) {
  return { ...weeklyLists(items, weeklyWindow(new Date(), previous), []), canSubscribe: false, preview: true }
}
