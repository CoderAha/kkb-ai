import type { Tool, Lang } from './types'
import { names } from './ui'

// Keep Korean syllables and Japanese voiced marks intact when folding Latin accents.
function normalize(text: string) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .normalize('NFD')
    .replace(/([a-z])[\u0300-\u036f]+/gu, '$1')
    .normalize('NFC')
    .replace(/[-‐‑–—_/,，。?!！？:：·]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

// A task can match a curated tool, a new listing's tags or its short description.
// Match specific capabilities, not a generic word such as "video" or "AI".
const tasks: [RegExp, string[], string[]][] = [
  [
    /(?:語音|录音|音频|语音|音訊|视频)?(?:轉|转)(?:成|为|為)?(?:文字|文本)|转录|轉錄|轉寫|转写|语音识别|文字起こし|전사|음성 (?:받아쓰기|인식|텍스트)|transkription|транскри[а-я]+|расшифров[а-я]+|\btranscri(?:be|bing|ptions?|pcion|cao)\b|speech to text|audio to text/,
    ['whisper', 'otter', 'feishu-minutes', 'descript'],
    ['transcription', 'transcript', 'speech to text', 'asr'],
  ],
  [
    /動画に字幕を付ける|(?:视频|影片|短片)?(?:加上|添加|加|自动生成|生成|上)?字幕(?:自动生成|生成)?|(?:동영상 |영상 )?자막|(?:add |auto |automatic )?(?:video )?(?:subtitles?|captions?)(?: to (?:a )?video)?|sous titres(?: video)?|untertitel|субтитр[а-я]*|subtitulos?|legendas?|\bsrt\b/,
    ['capcut', 'whisper', 'kdenlive'],
    ['subtitles', 'captions', 'subtitle editor', 'srt'],
  ],
  [
    /繪圖|繪畫|生成圖片|圖片生成|文生圖|이미지 생성|generer (?:des |une )?images?|bilder erstellen|bildgenerator|генерация изображени[йя]|generar imagen(?:es)?|gerar image(?:m|ns)|画图|绘图|绘画|文生图|生成图像|生成图片|图片生成|图像生成|画像生成|drawing|art generator|generate (?:an )?images?|image generat(?:ion|or)s?|text to image/,
    ['midjourney', 'ideogram', 'jimeng', 'leonardo', 'comfyui', 'recraft'],
    ['text to image', 'image generation', 'image generator', 'generative art'],
  ],
  [
    /剪影片|影片剪輯|동영상 편집|영상 편집|montage video|videoschnitt|видеомонтаж|editar video|edicion de video|edicao de video|剪视频|视频剪辑|剪辑视频|视频编辑|動画編集|video edit(?:or|ing)?s?|edit videos?/,
    ['capcut', 'kdenlive', 'descript'],
    ['video editing', 'video editor'],
  ],
  [
    /生成影片|影片生成|동영상 생성|generer une video|video erstellen|генерация видео|generar video|gerar video|文生视频|图生视频|生成视频|视频生成|動画生成|generate videos?|text to video|video generat(?:ion|or)s?/,
    ['kling', 'runway', 'pika', 'luma'],
    ['video generation', 'text to video', 'image to video'],
  ],
  [
    /寫程式|程式設計|코딩|assistant de code|programmierhilfe|программирование|programacion|programacao|写代码|写程序|编程助手|コード補完|coding assistant/,
    ['cursor', 'github-copilot', 'cline', 'trae', 'replit'],
    ['coding agent', 'code completion', 'ide'],
  ],
  [
    /建立網站|웹사이트 제작|creer un site|website erstellen|создать сайт|crear sitio web|criar site|做网站|建网站|生成网页|サイト作成|website builder|build a website/,
    ['v0', 'framer', 'replit'],
    ['website builder', 'landing pages', 'web design'],
  ],
  [
    /會議紀錄|會議紀要|회의록|compte rendu|sitzungsprotokoll|протокол встречи|acta de reunion|ata de reuniao|会议纪要|整理会议|(?:会議の)?議事録|会議録|meeting (?:minutes|notes)/,
    ['otter', 'feishu-minutes'],
    ['meeting notes', 'meeting minutes'],
  ],
  [
    /(?:做|制作|生成)?\s*\bppt[x]?\b|簡報|프레젠테이션|diaporama|prasentation|презентаци[аяиюй]|presentacion|apresentacao|幻灯片|做演示|スライド|presentation maker/,
    ['gamma', 'canva', 'libreoffice'],
    ['slides', 'presentations'],
  ],
  [
    /找論文|論文搜尋|논문 검색|articles scientifiques|fachartikel|поиск статей|articulos cientificos|artigos cientificos|查论文|找论文|文献检索|学术搜索|論文検索|research papers/,
    ['consensus', 'elicit', 'scite'],
    ['academic', 'papers', 'literature review'],
  ],
  [
    /더빙|doublage|synchronisation|озвучка|doblaje|dublagem|配音|吹き替え|voice ?over|dubbing/,
    ['elevenlabs', 'heygen'],
    ['voiceover', 'dubbing'],
  ],
  [
    /原型設計|프로토타입|prototypage|prototypen|прототип|prototipos?|原型设计|线框图|ワイヤーフレーム|prototyping/,
    ['figma', 'uizard', 'v0'],
    ['wireframes', 'mockup'],
  ],
  [
    /聊天機器人|챗봇|чат бот|聊天助手|聊天机器人|チャットボット|chatbots?/,
    ['chatgpt', 'claude', 'doubao', 'kimi', 'jan', 'deepseek', 'gemini'],
    ['chat', 'chatbot'],
  ],
  [
    /網路搜尋|웹 검색|recherche web|websuche|поиск в интернете|busqueda web|busca na web|联网搜索|查资料|情報検索|web search/,
    ['perplexity', 'metaso', 'gemini'],
    ['web search'],
  ],
  [
    /播客剪輯|팟캐스트 편집|montage de podcast|podcast schneiden|монтаж подкаста|editar podcast|播客剪辑|播客降噪|ポッドキャスト編集|podcast edit(?:ing|or)?/,
    ['descript', 'adobe-podcast', 'audacity'],
    ['podcast', 'podcasts'],
  ],
  [
    /音樂生成|음악 생성|creer de la musique|musik erstellen|создать музыку|crear musica|criar musica|作曲|写歌|生成音乐|音乐生成|音楽生成|make music|music generator/,
    ['suno', 'aiva'],
    ['composing', 'music generation'],
  ],
  [
    /寫文章|改寫|글쓰기|aide a la redaction|schreibassistent|написать текст|asistente de escritura|assistente de escrita|写文章|文案润色|改写|文章校正|writing assistant/,
    ['claude', 'chatgpt', 'grammarly', 'notion-ai'],
    ['proofreading', 'writing assistant'],
  ],
  [
    /录屏|屏幕录制|螢幕錄影|画面録画|화면 녹화|screen record(?:er|ing)|enregistrement d['’]ecran|bildschirmaufnahme|запись экрана|grabar pantalla|gravar tela/,
    ['obs-studio'],
    ['screen recording', 'screencast'],
  ],
  [
    /修图|修圖|图片编辑|影像編輯|画像編集|사진 편집|photo edit(?:ing|or)|image edit(?:ing|or)|retouche photo|bildbearbeitung|фоторедактор|editar fotos?/,
    ['gimp', 'designkit', 'canva'],
    ['photo editing', 'image editor'],
  ],
  [
    /音频编辑|音訊編輯|音声編集|오디오 편집|audio edit(?:ing|or)|montage audio|audiobearbeitung|аудиоредактор|editar audio/,
    ['audacity', 'descript'],
    ['audio editing', 'audio editor'],
  ],
  [
    /视频压缩|压缩视频|影片壓縮|壓縮影片|動画圧縮|동영상 압축|compress videos?|video compression|compresser une video|video komprimieren|сжать видео|comprimir video/,
    ['handbrake'],
    ['video compression', 'transcoding'],
  ],
  [
    /矢量绘图|向量繪圖|矢量图|向量圖|ベクター|벡터|vector (?:graphics|editor|illustration)|dessin vectoriel|vektorgrafik|векторная графика|graficos? vetoriais|graficos? vectoriales/,
    ['inkscape', 'recraft'],
    ['vector', 'svg'],
  ],
  [
    /白板|手绘流程图|手繪流程圖|ホワイトボード|화이트보드|whiteboard|tableau blanc|онлайн доска|pizarra|quadro branco/,
    ['excalidraw'],
    ['whiteboard', 'diagramming'],
  ],
]

const aliases = new Map<string, string[]>([
  ['capcut', ['剪映']],
  ['kling', ['可灵', '可靈']],
  ['jimeng', ['即梦', '即夢']],
  ['feishu-minutes', ['飞书妙记', '飛書妙記']],
  ['chatgpt', ['gpt', 'openai chatgpt']],
  ['deepseek', ['深度求索']],
  ['metaso', ['秘塔']],
  ['obs-studio', ['obs']],
])
const open =
  /开放源码|開放原始碼|开源|開源|오픈 ?소스|(?:с )?открытым исходным кодом|открытый код|(?:de )?codigo (?:abierto|aberto)|オープンソースの?|\b(?:open ?source|quelloffen\w*|logiciel libre)\b/
const free =
  /免费|免費|무료|無料の?|\b(?:free|gratuit(?:[eao]s?|s|ement)?|gratis|kostenlos(?:e[nmrs]?)?)\b|бесплатн[а-я]+/
const alternative =
  /(?:的\s*)?(?:替代(?:方案|品|软件|工具|軟體)?|平替)|(?:の\s*)?代(?:替(?:ソフト|ツール|品)?|わり)|(?:의\s*)?대안|\balternativ(?:es?|en|as?)(?: to| for| zu| fur| ao| a| para| pour| de)?\b|аналог(?:и)?|альтернатив[аы]/
const generic =
  /\b(?:ai|tools?|software|apps?|please)\b|^(?:请|請|帮我|幫我|我想|想|给|給|把|推荐|推薦|一个|一個)+|(?:的)?(?:工具|软件|軟體|神器)$|^(?:の|的)$/g
const compact = (s: string) => s.replace(/[\s.]+/g, '')

function indexTool(tool: Tool) {
  const names = [tool.name, tool.slug, ...(aliases.get(tool.slug) || [])].map(normalize)
  const tags = tool.tags.map(normalize)
  const copy = Object.values(tool.copy)
  const byLocale = new Map(Object.entries(tool.copy).map(([locale, v]) => [locale, normalize(v.tagline)]))
  const titles = [...byLocale.values()].join(' ')
  const descriptions = normalize(copy.map((v) => v.description).join(' '))
  return {
    names,
    ids: names.map(compact),
    tags,
    byLocale,
    titles,
    descriptions,
  }
}
const index = new WeakMap<Tool, ReturnType<typeof indexTool>>()
function fields(tool: Tool) {
  let result = index.get(tool)
  if (!result) {
    result = indexTool(tool)
    index.set(tool, result)
  }
  return result
}

// Short Latin tokens such as "UI" should not match letters inside unrelated words.
function contains(text: string, word: string) {
  if (word.length > 3 || !/^[a-z0-9]+$/.test(word)) return text.includes(word)
  return text.split(/[^\p{L}\p{N}]+/u).includes(word)
}

export function matching(tools: Tool[], lang: Lang, text: string, cat = '', price = '', relevant = true) {
  const query = normalize(text.slice(0, 96))
  const eligible = (tool: Tool) => (!price || price === tool.pricing) && (!cat || cat === tool.category)
  if (!query) return text.trim() ? [] : tools.filter(eligible)
  const labels = names(lang)
  const onlyOpen = open.test(query),
    onlyFree = free.test(query)
  const remainder = normalize(query.replace(open, ' ').replace(free, ' '))
  const phrase = normalize(remainder.replace(generic, ' '))
  const base = compact(phrase)
  const candidate = alternative.test(remainder) ? compact(normalize(remainder.replace(alternative, ' '))) : ''
  const origin = candidate && tools.find((t) => fields(t).ids.includes(candidate))
  const available = tools.filter(
    (tool) =>
      eligible(tool) &&
      (!onlyFree || tool.pricing !== 'paid') &&
      (!onlyOpen || tool.pricing === 'open-source'),
  )
  if (origin) {
    const alternatives = rankRelated(available, origin, false)
    // For a user-selected sort order, ties should keep the catalog order.
    return relevant ? alternatives : available.filter((tool) => alternatives.includes(tool))
  }
  // Prefer "vector drawing" to the more general "drawing" if both match.
  let intent: (typeof tasks)[number] | undefined
  let longest = 0
  for (const task of tasks) {
    const length = task[0].exec(phrase)?.[0].length || 0
    if (length > longest) {
      intent = task
      longest = length
    }
  }
  const extras = intent ? normalize(phrase.replace(intent[0], ' ').replace(generic, ' ')) : phrase
  const words = extras ? extras.split(' ') : []
  const raw = compact(remainder)
  const hits: { tool: Tool; priority: number }[] = []
  for (const tool of available) {
    const item = fields(tool)
    // Preserve full product names containing "AI", e.g. Notion AI.
    let priority = item.ids.includes(raw) ? 200 : base && item.ids.includes(base) ? 190 : 0
    if (!priority) {
      if (!phrase) {
        if (!(onlyOpen || onlyFree)) continue
      } else {
        let capability = 0
        if (intent) {
          const [pattern, seeds, tags] = intent
          const position = seeds.indexOf(tool.slug)
          capability =
            position >= 0
              ? 72 - position
              : item.tags.some((tag) => tags.includes(tag) || pattern.test(tag))
                ? 60
                : pattern.test(item.byLocale.get(lang) || '')
                  ? 48
                  : 0
          if (!capability) continue
        }
        const tokens = words.map((word) => {
          if (item.names.some((name) => name.startsWith(word))) return 84
          if (item.names.some((name) => contains(name, word))) return 79
          if (item.tags.includes(word)) return 72
          if (tool.category === word || normalize(labels.cat[tool.category]) === word) return 68
          if (item.tags.some((tag) => contains(tag, word))) return 58
          if (word.length === 1) return 0
          if (contains(item.titles, word)) return 35
          if (word.length < 3 && /^[a-z0-9]+$/.test(word)) return 0
          return contains(item.descriptions, word) ? 14 : 0
        })
        if (tokens.includes(0)) continue
        priority = capability + (tokens.length ? Math.min(...tokens) : 0)
      }
    }
    hits.push({ tool, priority })
  }
  // Explicit sorting and rankings rely on the original catalog order for tied scores.
  if (relevant)
    hits.sort((a, b) => b.priority - a.priority || Number(!!b.tool.featured) - Number(!!a.tool.featured))
  return hits.map((x) => x.tool)
}
// Shared tasks outrank broad categories. Tag matches also cover new submissions
// without requiring their slugs in an editorial list.
export function relatedTools(pool: Tool[], source: Tool) {
  return rankRelated(pool, source, true)
}

function rankRelated(pool: Tool[], source: Tool, allowCategoryFallback: boolean) {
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
  const matches = allowCategoryFallback && !close.length ? ranked : close
  return matches.slice(0, 4).map((x) => x.tool)
}

// Reuse the directory's language-aware patterns. Coarse, bounded categories are
// all that may cross the analytics boundary, including when nothing matched.
const taskCategory: Partial<Record<string, import('./types').Category>> = {
  transcription: 'audio',
  subtitles: 'video',
  'text to image': 'image',
  'video editing': 'video',
  'video generation': 'video',
  'coding agent': 'code',
  'website builder': 'code',
  'meeting notes': 'productivity',
  slides: 'productivity',
  academic: 'research',
  voiceover: 'audio',
  wireframes: 'design',
  chat: 'writing',
  'web search': 'research',
  podcast: 'audio',
  composing: 'audio',
  proofreading: 'writing',
  'screen recording': 'video',
  'photo editing': 'image',
  'audio editing': 'audio',
  'video compression': 'video',
  vector: 'design',
  whiteboard: 'design',
}
export function searchPurpose(input: string): import('./conversions').Purpose {
  const query = normalize(input.slice(0, 96))
  if (alternative.test(query)) return 'alternatives'
  let intent: import('./types').Category | undefined
  let length = 0
  for (const [pattern, , tags] of tasks) {
    const score = pattern.exec(query)?.[0].length || 0
    if (score > length && Object.hasOwn(taskCategory, tags[0])) {
      length = score
      intent = taskCategory[tags[0]]
    }
  }
  return intent || (open.test(query) ? 'open-source' : free.test(query) ? 'free' : 'other')
}
