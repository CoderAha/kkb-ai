// Files from @lobehub/icons-static-svg. See public/models/LICENSE.txt.
const icons: Record<string, string> = {
  'Alibaba Qwen': 'qwen',
  OpenAI: 'openai',
  MiniMax: 'minimax',
  'Mistral AI': 'mistral',
  ElevenLabs: 'elevenlabs',
  Microsoft: 'microsoft',
  'Google DeepMind': 'gemini',
  'Stability AI': 'stability',
  Suno: 'suno',
  'Fish Audio': 'fishaudio',
  ByteDance: 'bytedance',
  Kuaishou: 'kling',
  'Black Forest Labs': 'flux',
  xAI: 'grok',
  Ideogram: 'ideogram',
  Krea: 'krea',
  inclusionAI: 'antgroup',
  Skywork: 'skywork',
  Alibaba: 'alibaba',
  Runway: 'runway',
  Midjourney: 'midjourney',
  Recraft: 'recraft',
  Lightricks: 'lightricks',
  PixVerse: 'pixverse',
  Meta: 'meta',
}
export function brand(maker: string, name: string) {
  if (/kling/i.test(name)) return 'kling'
  if (/qwen/i.test(name)) return 'qwen'
  return icons[maker]
}
