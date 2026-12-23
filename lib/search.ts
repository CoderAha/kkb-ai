import type { Tool, Lang } from './types'
import { names } from './ui'

// Match common use cases locally. Analytics receives only the result count.
const tasks: [RegExp, string[]][] = [
  [
    /语音转文字|转成文字|转文字|转文本|音频转写|语音识别|转录|文字起こし|transcri(?:be|ption)|speech to text/,
    ['whisper', 'otter', 'feishu-minutes', 'descript'],
  ],
  [
    /画图|绘图|文生图|生成图片|画像生成|generate images?|text to image/,
    ['midjourney', 'ideogram', 'jimeng', 'leonardo', 'comfyui', 'recraft'],
  ],
  [/剪视频|视频剪辑|剪辑视频|動画編集|video edit/, ['capcut', 'descript']],
  [
    /文生视频|图生视频|生成视频|视频生成|動画生成|generate video|text to video/,
    ['kling', 'runway', 'pika', 'luma'],
  ],
  [
    /写代码|写程序|编程助手|コード補完|coding assistant/,
    ['cursor', 'github-copilot', 'cline', 'trae', 'replit'],
  ],
  [/做网站|建网站|生成网页|サイト作成|website builder/, ['v0', 'framer', 'replit']],
  [/会议纪要|整理会议|会議録|議事録|meeting minutes/, ['otter', 'feishu-minutes']],
  [/做\s*ppt|幻灯片|做演示|スライド|presentation maker/, ['gamma', 'canva']],
  [/查论文|找论文|文献检索|学术搜索|論文検索|research papers/, ['consensus', 'elicit', 'scite']],
  [/配音|吹き替え|voiceover|dubbing/, ['elevenlabs', 'heygen']],
  [/原型设计|线框图|ワイヤーフレーム|prototyping/, ['figma', 'uizard', 'v0']],
  [
    /聊天助手|聊天机器人|チャットボット|chatbot/,
    ['chatgpt', 'claude', 'doubao', 'kimi', 'jan', 'deepseek', 'gemini'],
  ],
  [/联网搜索|查资料|情報検索|web search/, ['perplexity', 'metaso', 'gemini']],
  [/播客剪辑|播客降噪|ポッドキャスト編集|podcast edit/, ['descript', 'adobe-podcast']],
  [/作曲|写歌|生成音乐|音乐生成|音楽生成|make music/, ['suno', 'aiva']],
  [/写文章|文案润色|改写|文章校正|writing assistant/, ['claude', 'chatgpt', 'grammarly', 'notion-ai']],
]
const normalize = (s: string) => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ')
export function matching(tools: Tool[], lang: Lang, text: string, cat = '', price = '') {
  const labels = names(lang)
  const q = normalize(text)
  const words = q.split(' ')
  const suggested = new Set(tasks.filter(([pattern]) => pattern.test(q)).flatMap(([, slugs]) => slugs))
  return tools.filter((tool) => {
    if ((price && price !== tool.pricing) || (cat && cat !== tool.category)) return false
    if (!q) return true
    const src = normalize(
      [
        tool.name,
        tool.slug,
        labels.cat[tool.category],
        tool.category,
        ...tool.tags,
        ...Object.values(tool.copy).flatMap((v) => [v.tagline, v.description]),
      ].join(' '),
    )
    // Don't recommend a paid option to someone explicitly looking for a free one.
    if (/免费|無料|\bfree\b/.test(q) && tool.pricing === 'paid') return false
    if (/开源|オープンソース|open.source/.test(q) && tool.pricing !== 'open-source') return false
    return words.every((w) => src.includes(w)) || suggested.has(tool.slug)
  })
}

// Shared tasks outrank broad categories. Tag matches also cover new submissions
// without requiring their slugs in an editorial list.
export function relatedTools(pool: Tool[], source: Tool) {
  const common = new Set(
    tasks.filter(([, slugs]) => slugs.includes(source.slug)).flatMap(([, slugs]) => slugs),
  )
  const label = (v: string) =>
    normalize(v)
      .replace(/^transcript$/, 'transcription')
      .replace(/^podcasts$/, 'podcast')
  const genericTags = new Set([
    'local',
    'chinese',
    'assistant',
    'english',
    'google',
    'editing',
    'workflows',
    'documents',
    'prototyping',
  ])
  const tags = new Set(source.tags.map(label).filter((tag) => !genericTags.has(tag)))
  const ranked = pool
    .filter((tool) => tool.slug !== source.slug)
    .map((tool) => {
      const shared = tool.tags.filter((tag) => tags.has(label(tag))).length
      const sameCategory = tool.category === source.category
      return {
        tool,
        score: (common.has(tool.slug) ? 12 : 0) + Math.min(3, shared) * 4 + (sameCategory ? 3 : 0),
      }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
  const close = ranked.filter((x) => x.score > 3)
  return (close.length ? close : ranked).slice(0, 4).map((x) => x.tool)
}
