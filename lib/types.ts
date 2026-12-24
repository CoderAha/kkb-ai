export const langs = ['en', 'zh', 'zh-tw', 'ko', 'ja', 'fr', 'de', 'ru', 'es', 'pt'] as const
export type Lang = (typeof langs)[number]
export const categories = [
  'writing',
  'image',
  'video',
  'audio',
  'code',
  'productivity',
  'design',
  'research',
] as const
export type Category = (typeof categories)[number]
export const prices = ['free', 'freemium', 'paid', 'open-source'] as const
export type Price = (typeof prices)[number]
export type Copy = { tagline: string; description: string }
export type Tool = {
  alphaIndex?: number
  selection?: import('./access-ui').Spec
  slug: string
  name: string
  url: string
  logo?: string
  category: Category
  pricing: Price
  tags: string[]
  copy: Record<Lang, Copy>
  createdAt?: string
  updatedAt?: string
  publishedAt?: string
  featured?: boolean
  views?: number
  clicks?: number
  saves?: number
}
export type User = {
  id: string
  email: string
  role: 'user' | 'admin'
  verified: boolean
}
