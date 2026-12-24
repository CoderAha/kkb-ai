import { kinds, tasks, type Task, type Kind, type Entry } from './types'
import type { ModelText } from './text'
export type Query = Record<string, string | string[] | undefined>
export type Filters = { q: string; task: Task | ''; access: '' | 'code' | 'weights'; sort: '' | 'latest' }
export const defaults: Filters = { q: '', task: '', access: '', sort: '' }

export function parse(query: Query, kind?: Kind): Filters {
  const { q, task, access, sort } = query
  return {
    q: typeof q === 'string' ? q.slice(0, 100) : '',
    task: kinds.flatMap((k) => (!kind || k === kind ? [...tasks[k]] : [])).find((v) => v === task) || '',
    access: access === 'code' || access === 'weights' ? access : '',
    sort: sort === 'latest' ? sort : '',
  }
}
export function queryString(filters: Filters, params = new URLSearchParams()) {
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value)
    else params.delete(key)
  }
  return params.size ? '?' + params.toString() : ''
}

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '')
}
const synonyms: Partial<Record<Task, string>> = {
  tts: 'speech synthesis text to speech 文字转语音 配音 朗读 文字轉語音',
  asr: 'speech to text transcription stt 转写 转录 语音转文字 字幕 轉錄',
  live: 'real time voice chat 实时语音 語音聊天',
  clone: 'voice cloning 音色 复刻',
  sfx: 'sound effects 音效',
  music: 'music 音乐 歌曲',
  t2i: 'text to image 图片 生成图像 绘画 绘图 画图 生图 圖像',
  t2v: 'text to video 文字生成视频 文生视频',
  i2v: 'image to video 图片生成视频 图生视频',
  v2v: 'video to video 视频剪辑',
  edit: 'image editing 修图 改图 图片编辑',
}
export function matchModels(rows: Entry[], filters: Filters, t: ModelText) {
  const { q, task, access, sort } = filters
  const terms = q.split(/\s+/).map(normalize).filter(Boolean)
  const found = rows.filter((m) => {
    if ((task && !m.tasks.includes(task)) || (access && !m[access])) return false
    if (!terms.length) return !q.trim()
    const text = normalize(
      [
        m.name,
        m.maker,
        m.kind,
        t[m.kind],
        m.summary,
        m.license,
        ...(m.aliases || []),
        ...m.tasks.flatMap((k) => [k, t.taskNames[k], synonyms[k]]),
      ].join(' '),
    )
    return terms.every((term) => text.includes(term))
  })
  return sort === 'latest' ? found.sort((a, b) => b.date.localeCompare(a.date)) : found
}
