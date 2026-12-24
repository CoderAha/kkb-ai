import { choicesText } from '../../lib/choice-labels'
import { guidesFor } from '../../lib/choices'
import { kinds } from '../../lib/models/types'
import { modelText, heading } from '../../lib/models/text'
import { allText } from '../../lib/all-text'
import { weeklyText } from '../../lib/weekly-text'
import { selections } from '../../lib/topics'
import { pickText } from '../../lib/pick-text'
import { pickCopy } from '../../lib/pick-copy'
import { directory, guideURL, language, localURL, machineHeaders, md } from '../../lib/discovery'
import { categories, langs } from '../../lib/types'
import { guides } from '../../lib/guides'
import { langLabel, names, site, tr } from '../../lib/ui'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const lang = language(req) || 'en'
  const labels = names(lang)
  const t = tr(lang)
  const tools = await directory()
  const lines = [
    '# KKB.ai',
    '',
    '> ' + labels.summary,
    '',
    t(
      'Each tool has a profile in the directory. Check the publisher’s website for current terms and pricing.',
      '每款工具都有独立介绍页。价格、使用限制和条款请以发布方官网为准。',
      '各ツールには紹介ページがあります。最新の価格と利用条件は提供元の公式サイトでご確認ください。',
    ),
    '',
    '## ' + labels.explore,
    '',
    ...langs.map((code) => '- [' + langLabel[code] + '](' + localURL(code) + ')'),
    '- [' + allText[lang].title + '](' + localURL(lang, '/all') + ')',
    '- [' + weeklyText[lang].title + '](' + localURL(lang, '/weekly') + ')',
    '- [' + choicesText(lang).hub + '](' + localURL(lang, '/alternatives') + ')',
    ...guidesFor(tools, lang).flatMap((g) =>
      [g.alt, g.vs].map((x) => '- [' + md(x.title) + '](' + localURL(lang, x.path) + ')'),
    ),
    '- [' + labels.rankings + '](' + localURL(lang, '/rankings') + ')',
    '- [' + labels.about + '](' + localURL(lang, '/about') + ')',
    '',
    '## [' + modelText(lang).title + '](' + localURL(lang, '/models') + ')',
    '',
    ...kinds.map((k) => '- [' + heading(modelText(lang), k) + '](' + localURL(lang, '/models/' + k) + ')'),
    '',
    '## ' + pickText[lang].collections,
    '',
    '- [' + pickText[lang].new + '](' + localURL(lang, '/new') + ')',
    '- [' + pickText[lang].pick + '](' + localURL(lang, '/collections') + ')',
    ...selections(tools).map(
      ({ key }) => '- [' + md(pickCopy[lang][key].title) + '](' + localURL(lang, '/collections/' + key) + ')',
    ),
    '',
    '## ' + labels.categories,
    '',
    ...categories.map((key) => '- [' + labels.cat[key] + '](' + localURL(lang, '/categories/' + key) + ')'),
    '',
    '## ' + labels.guides,
    '',
    ...guides.map((guide) => '- [' + md(guide.copy[lang].title) + '](' + guideURL(lang, guide.slug) + ')'),
    '',
    '## ' + t('Public data', '公开数据', '公開データ'),
    '',
    '- [' +
      t('Tool profiles and guides', '工具介绍与操作指南', 'ツール紹介とガイド') +
      '](' +
      site +
      '/llms-full.txt?lang=' +
      lang +
      ')',
    '- [JSON · ' +
      tools.length +
      ' ' +
      (lang === 'ru'
        ? ({ one: 'инструмент', few: 'инструмента' } as Record<string, string>)[
            new Intl.PluralRules('ru').select(tools.length)
          ] || 'инструментов'
        : t('tools', '款工具', '件のツール')) +
      '](' +
      site +
      '/tools.json)',
    '- [RSS](' + site + '/feed.xml' + (lang === 'en' ? '' : '?lang=' + lang) + ')',
    '- [Sitemap](' + site + '/sitemap.xml)',
    '',
    '## Optional',
    '',
    '- [' + labels.terms + '](' + localURL(lang, '/terms') + ')',
    '- [' + labels.privacy + '](' + localURL(lang, '/privacy') + ')',
    '',
  ]
  return new Response(lines.join('\n'), { headers: machineHeaders('text/plain', lang) })
}
