import type { Lang, Category, Price } from './types'
export const site = process.env.NEXT_PUBLIC_KKB_SITE || 'https://kkb.ai'
export const repo = 'https://github.com/CoderAha/kkb-ai'
export const tr = (l: Lang) => (en: string, zh: string, ja: string) =>
  l === 'zh' ? zh : l === 'ja' ? ja : en
export const langLabel = { en: 'English', zh: '简体中文', ja: '日本語' }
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
    title: t('AI tools for your next idea', '给下一个灵感，找个好工具', '次のひらめきに、AI を。'),
    summary: t(
      'Find and compare AI tools for writing, design, research, coding, video and more. Browse by task, check pricing, and save your favorites.',
      '按任务发现好用的 AI 工具，比较功能、定价和使用限制。涵盖视频、设计、开发、写作等场景，支持收藏和投稿。',
      '仕事に合う AI ツールを見つけて、機能や料金を比較。動画・デザイン・開発・文章作成など、目的別に探して保存できます。',
    ),
  }
}
export const wide = ['categories', 'rankings', 'guides', 'compare', 'about', 'privacy', 'terms'] as const
export const studio = ['login', 'register', 'submit', 'admin', 'dashboard', 'verify', 'reset'] as const
export function logoPath(t: { logo?: string }) {
  return t.logo?.startsWith('/brands/') || t.logo?.startsWith('https://') ? t.logo : undefined
}
