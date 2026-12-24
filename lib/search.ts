import type { Tool, Lang } from './types'
import { names } from './ui'

// Match common use cases locally. Analytics receives only the result count.
const tasks: [RegExp, string[]][] = [
  [
    /語音轉文字|轉錄|轉寫|전사|음성 받아쓰기|음성 인식|음성 텍스트|transkription|транскри|расшифров|transcripci|transcriç|语音转文字|转成文字|转文字|转文本|音频转写|语音识别|转录|文字起こし|transcri(?:be|ption)|speech to text/,
    ['whisper', 'otter', 'feishu-minutes', 'descript'],
  ],
  [
    /繪圖|生成圖片|이미지 생성|générer des images|bilder erstellen|генерация изображ|generar imágenes|gerar imagens|画图|绘图|文生图|生成图片|画像生成|generate images?|text to image/,
    ['midjourney', 'ideogram', 'jimeng', 'leonardo', 'comfyui', 'recraft'],
  ],
  [
    /剪影片|影片剪輯|동영상 편집|영상 편집|montage vidéo|videoschnitt|видеомонтаж|editar vídeo|edición de vídeo|edição de vídeo|剪视频|视频剪辑|剪辑视频|動画編集|video edit/,
    ['capcut', 'descript'],
  ],
  [
    /生成影片|影片生成|동영상 생성|générer une vidéo|video erstellen|генерация видео|generar video|gerar vídeo|文生视频|图生视频|生成视频|视频生成|動画生成|generate video|text to video/,
    ['kling', 'runway', 'pika', 'luma'],
  ],
  [
    /寫程式|程式設計|코딩|assistant de code|programmierhilfe|программирование|programación|programação|写代码|写程序|编程助手|コード補完|coding assistant/,
    ['cursor', 'github-copilot', 'cline', 'trae', 'replit'],
  ],
  [
    /建立網站|웹사이트 제작|créer un site|website erstellen|создать сайт|crear sitio web|criar site|做网站|建网站|生成网页|サイト作成|website builder/,
    ['v0', 'framer', 'replit'],
  ],
  [
    /會議紀錄|會議紀要|회의록|compte rendu|sitzungsprotokoll|протокол встречи|acta de reunión|ata de reunião|会议纪要|整理会议|会議録|議事録|meeting minutes/,
    ['otter', 'feishu-minutes'],
  ],
  [
    /做\s*ppt|簡報|프레젠테이션|diaporama|präsentation|презентац|presentaci|apresentaç|幻灯片|做演示|スライド|presentation maker/,
    ['gamma', 'canva'],
  ],
  [
    /找論文|論文搜尋|논문 검색|articles scientifiques|fachartikel|поиск статей|artículos científicos|artigos científicos|查论文|找论文|文献检索|学术搜索|論文検索|research papers/,
    ['consensus', 'elicit', 'scite'],
  ],
  [
    /더빙|doublage|synchronisation|озвучка|doblaje|dublagem|配音|吹き替え|voiceover|dubbing/,
    ['elevenlabs', 'heygen'],
  ],
  [
    /原型設計|프로토타입|prototypage|прототип|prototip|原型设计|线框图|ワイヤーフレーム|prototyping/,
    ['figma', 'uizard', 'v0'],
  ],
  [
    /聊天機器人|챗봇|чат-бот|聊天助手|聊天机器人|チャットボット|chatbot/,
    ['chatgpt', 'claude', 'doubao', 'kimi', 'jan', 'deepseek', 'gemini'],
  ],
  [
    /網路搜尋|웹 검색|recherche web|websuche|поиск в интернете|búsqueda web|busca na web|联网搜索|查资料|情報検索|web search/,
    ['perplexity', 'metaso', 'gemini'],
  ],
  [
    /播客剪輯|팟캐스트 편집|montage de podcast|podcast schneiden|монтаж подкаста|editar podcast|播客剪辑|播客降噪|ポッドキャスト編集|podcast edit/,
    ['descript', 'adobe-podcast'],
  ],
  [
    /音樂生成|음악 생성|créer de la musique|musik erstellen|создать музыку|crear música|criar música|作曲|写歌|生成音乐|音乐生成|音楽生成|make music/,
    ['suno', 'aiva'],
  ],
  [
    /寫文章|改寫|글쓰기|aide à la rédaction|schreibassistent|написать текст|asistente de escritura|assistente de escrita|写文章|文案润色|改写|文章校正|writing assistant/,
    ['claude', 'chatgpt', 'grammarly', 'notion-ai'],
  ],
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
    if (
      /免费|免費|무료|gratuit|gratis|kostenlos|бесплат|grátis|無料|\bfree\b/.test(q) &&
      tool.pricing === 'paid'
    )
      return false
    if (
      /开源|開源|開放原始碼|오픈 소스|открытым исходным|código abierto|código aberto|オープンソース|open.source/.test(
        q,
      ) &&
      tool.pricing !== 'open-source'
    )
      return false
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
