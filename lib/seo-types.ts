export type SeoProvider = 'google' | 'indexnow' | 'baidu'
export type SeoStatus = 'pending' | 'sending' | 'accepted' | 'processing' | 'failed' | 'unknown'

export type SeoReport = {
  providers: Array<{
    id: SeoProvider
    configured: boolean
    pending: number
    accepted: number
    processing: number
    failed: number
    unknown: number
    remaining?: number
    lastRun?: string
    nextRun?: string
  }>
  sitemap: {
    url: string
    total: number
    discovered?: number
    lastRead?: string
    property?: string
    reportCode?: string
    reportAt?: string
    checked?: number
    indexed?: number
    unindexed?: number
  }
  items: Array<{
    id: string
    url: string
    provider: SeoProvider
    status: SeoStatus
    attempts: number
    updatedAt: string
    code?: string
    indexed?: boolean
    inspectedAt?: string
    removed: boolean
    nextRun?: string
  }>
  page: number
  total: number
  pageSize: number
  busy: boolean
}

export type SeoAction =
  | { action: 'sync' }
  | { action: 'retry'; id: string }
  | { action: 'inspect'; url: string }
  | { action: 'submitSitemap' }
  | {
      action: 'record'
      provider: SeoProvider
      urls: string[]
      status: 'accepted' | 'processing' | 'failed' | 'unknown'
      code: 'MANUAL_SUBMITTED' | 'MANUAL_SUCCESS' | 'MANUAL_FAILURE' | 'MANUAL_QUOTA' | 'MANUAL_UNKNOWN'
      remaining?: number
      discovered?: number
      lastRead?: string
    }

export type SeoResponse = {
  ok: true
  code?: string
  indexed?: boolean
  sent?: number
}
