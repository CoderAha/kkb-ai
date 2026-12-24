import { fields } from './access-ui'
import { readFilters } from './search-filters'
import type { Category } from './types'
type Query = Record<string, string | string[] | undefined>
const keys = ['q', 'price', 'cat', 'sort', 'view', ...fields]
export function isFiltered(params: Query) {
  return keys.some((k) => params[k] !== undefined)
}
export function initialFilters(params: Query, category?: Category, rank = false) {
  const u = new URL('https://kkb.ai/')
  for (const k of keys) {
    const value = params[k]
    if (typeof value === 'string') u.searchParams.set(k, value)
  }
  return readFilters(u, category, rank)
}
