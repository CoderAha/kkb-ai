import { extraText } from './locales'
import type { Lang, Category, Price } from './types'
export const site = process.env.NEXT_PUBLIC_KKB_SITE || 'https://kkb.ai'
export const repo = 'https://github.com/CoderAha/kkb-ai'
export const tr = (l: Lang) => (en: string, zh: string, ja: string) =>
  l === 'zh' ? zh : l === 'ja' ? ja : (extraText[l]?.[en] ?? en)
export const langLabel: Record<Lang, string> = {
  en: 'English',
  zh: '简体中文',
  'zh-tw': '繁體中文',
  ko: '한국어',
  ja: '日本語',
  fr: 'Français',
  de: 'Deutsch',
  ru: 'Русский',
  es: 'Español',
  pt: 'Português',
}
export const langFlag: Record<Lang, string> = {
  en: '🇺🇸',
  zh: '🇨🇳',
  'zh-tw': '🇭🇰',
  ko: '🇰🇷',
  ja: '🇯🇵',
  fr: '🇫🇷',
  de: '🇩🇪',
  ru: '🇷🇺',
  es: '🇪🇸',
  pt: '🇧🇷',
}
export function names(l: Lang) {
  const t = tr(l)
  const cat: Record<Category, string> = {
    writing: t('Writing', '写作', '文章'),
    image: t('Image', '图像', '画像'),
    video: t('Video', '视频', '動画'),
    audio: t('Audio', '音频', '音声'),
    code: t('Coding', '编程', '開発'),
    productivity: t('Productivity', '效率', '仕事効率化'),
    design: t('Design', '设计', 'デザイン'),
    research: t('Research', '研究', '調査'),
  }
  const price: Record<Price, string> = {
    free: t('Free', '免费', '無料'),
    freemium: t('Freemium', '免费增值', '無料枠あり'),
    paid: t('Paid', '付费', '有料'),
    'open-source': t('Open source', '开源', 'オープンソース'),
  }
  return {
    cat,
    price,
    explore: t('Discover', '发现', '見つける'),
    categories: t('Categories', '分类', 'カテゴリー'),
    guides: t('Guides', '指南', 'ガイド'),
    rankings: t('Rankings', '排行榜', 'ランキング'),
    saved: t('Saved', '收藏', '保存済み'),
    compare: t('Compare', '对比', '比較'),
    submit: t('Submit a tool', '投递作品', 'ツールを投稿'),
    login: t('Sign in', '登录', 'ログイン'),
    register: t('Sign up', '注册', '登録'),
    dashboard: t('Dashboard', '我的工作台', 'ダッシュボード'),
    admin: t('Admin', '管理后台', '管理画面'),
    reset: t('Reset password', '重置密码', 'パスワードの再設定'),
    verify: t('Verify email', '验证邮箱', 'メール認証'),
    about: t('About KKB', '关于 KKB', 'KKB について'),
    privacy: t('Privacy', '隐私政策', 'プライバシー'),
    terms: t('Terms', '使用条款', '利用規約'),
    title: t('Tools for your next idea', '给下一个灵感，找个好工具', '次のひらめきに、便利なツールを。'),
    summary: t(
      'Compare AI and non-AI products for writing, design, research, coding and video. Check pricing, save favorites or submit your product for free.',
      '按用途发现工具，比较功能和定价。收录写作、设计、研究、编程、视频等产品，AI 和非 AI 产品均可免费投稿。',
      '文章作成・デザイン・調査・開発・動画などのツールを探して料金を比較。AI の有無を問わず無料で投稿できます。',
    ),
  }
}
export const wide = ['categories', 'rankings', 'guides', 'compare', 'about', 'privacy', 'terms'] as const
export const studio = ['login', 'register', 'submit', 'admin', 'dashboard', 'verify', 'reset'] as const
export function logoPath(t: { logo?: string }) {
  return t.logo?.startsWith('/brands/') || t.logo?.startsWith('https://') ? t.logo : undefined
}
