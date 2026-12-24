import { allText } from '../../lib/all-text'
import { weeklyText } from '../../lib/weekly-text'
import { selections } from '../../lib/topics'
import { pickCopy } from '../../lib/pick-copy'
import { directory, guideURL, language, localURL, machineHeaders, md, toolURL } from '../../lib/discovery'
import { categories, langs } from '../../lib/types'
import { guides } from '../../lib/guides'
import { langLabel, names, site, tr } from '../../lib/ui'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const requested = language(req)
  const tools = await directory()
  const published = new Map(tools.map((tool) => [tool.slug, tool]))
  const lines = ['# KKB.ai', '', '> ' + site, '']
  for (const lang of requested ? [requested] : langs) {
    const labels = names(lang)
    const t = tr(lang)
    lines.push(
      '## [' + langLabel[lang] + '](' + localURL(lang) + ')',
      '',
      labels.summary,
      '',
      '- [' + allText[lang].title + '](' + localURL(lang, '/all') + ')',
      '- [' + weeklyText[lang].title + '](' + localURL(lang, '/weekly') + ')',
      '',
      t(
        'Quoted passages describe a product. Confirm prices and limits with the publisher.',
        '引文为工具介绍。最新价格与使用限制请向发布方核实。',
        '引用部分は製品の説明です。最新の価格や利用条件は提供元にご確認ください。',
      ),
      '',
    )
    for (const { key, entries } of selections(tools)) {
      const c = pickCopy[lang][key]
      lines.push(
        '### [' + md(c.title) + '](' + localURL(lang, '/collections/' + key) + ')',
        '',
        md(c.summary),
        '',
        ...entries.map(
          ({ tool, position }) =>
            '- [' + md(tool.name) + '](' + toolURL(lang, tool.slug) + ') · ' + md(c.uses[position]),
        ),
        '',
        md(c.check),
        '',
      )
    }
    for (const category of categories) {
      const entries = tools.filter((tool) => tool.category === category)
      if (!entries.length) continue
      lines.push('### [' + labels.cat[category] + '](' + localURL(lang, '/categories/' + category) + ')', '')
      for (const tool of entries) {
        lines.push(
          '#### [' + md(tool.name) + '](' + toolURL(lang, tool.slug) + ')',
          '',
          labels.price[tool.pricing] + (tool.tags.length ? ' · ' + tool.tags.map(md).join(' · ') : ''),
          '',
          '> ' + md(tool.copy[lang].tagline),
          '>',
          '> ' + md(tool.copy[lang].description),
          '',
        )
      }
    }
    lines.push('### [' + labels.guides + '](' + localURL(lang, '/guides') + ')', '')
    for (const guide of guides) {
      const copy = guide.copy[lang]
      const links = guide.tools.flatMap((slug) => {
        const tool = published.get(slug)
        return tool ? ['[' + md(tool.name) + '](' + toolURL(lang, slug) + ')'] : []
      })
      lines.push(
        '#### [' + md(copy.title) + '](' + guideURL(lang, guide.slug) + ')',
        '',
        md(copy.summary),
        '',
      )
      if (links.length) lines.push(links.join(' · '), '')
      copy.steps.forEach((step, index) =>
        lines.push(index + 1 + '. **' + md(step.heading) + '** ' + md(step.body), ''),
      )
    }
  }
  return new Response(lines.join('\n'), { headers: machineHeaders('text/plain', requested) })
}
