import type { Lang } from '../types'

export const modelNav: Record<Lang, string> = {
  en: 'Models',
  zh: '大模型',
  'zh-tw': 'AI 模型',
  ko: 'AI 모델',
  ja: 'AIモデル',
  fr: 'Modèles',
  de: 'Modelle',
  ru: 'Модели',
  es: 'Modelos',
  pt: 'Modelos',
}
export const kinds = ['image', 'video', 'audio'] as const
export type Kind = (typeof kinds)[number]
export const modelPaths = ['/models', ...kinds.map((k) => '/models/' + k)]
export const tasks = {
  image: ['t2i', 'edit', 'reference', 'vector', 'upscale'],
  video: ['t2v', 'i2v', 'v2v', 'av', 'motion', 'reference'],
  audio: ['tts', 'asr', 'music', 'sfx', 'live', 'clone'],
} as const
export type Task = (typeof tasks)[Kind][number]
// Order follows langs in lib/types.ts. Use the date of this release, never the date of inclusion.
export type Words = [string, string, string, string, string, string, string, string, string, string]
export type Model = {
  id: string
  name: string
  maker: string
  kind: Kind
  tasks: Task[]
  date: string
  site: string
  code?: string
  repository?: string
  weights?: string
  license?: string
  source?: string
  aliases?: string[]
  copy: Words
}

export type Entry = Omit<Model, 'copy'> & { summary: string; icon?: string }
export const modelUpdated = '2026-12-24'
