import { choicesText } from '../../lib/choice-labels'
import { guidesFor } from '../../lib/choices'
import { entries } from '../../lib/models/catalog'
import { kinds } from '../../lib/models/types'
import { modelText, heading } from '../../lib/models/text'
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
      '- [' + choicesText(lang).hub + '](' + localURL(lang, '/alternatives') + ')',
      ...guidesFor(tools, lang).flatMap((g) =>
        [g.alt, g.vs].map((x) => '- [' + md(x.title) + '](' + localURL(lang, x.path) + ')'),
      ),
      '',
      t(
        'Quoted passages describe a product. Confirm prices and limits with the publisher.',
        '引文为工具介绍。最新价格与使用限制请向发布方核实。',
        '引用部分は製品の説明です。最新の価格や利用条件は提供元にご確認ください。',
      ),
      '',
    )
    const modelsText = modelText(lang)
    lines.push('### [' + modelsText.title + '](' + localURL(lang, '/models') + ')', '', modelsText.note, '')
    for (const kind of kinds) {
      lines.push('#### [' + heading(modelsText, kind) + '](' + localURL(lang, '/models/' + kind) + ')', '')
      for (const m of entries(lang, kind)) {
        lines.push(
          '- [' +
            md(m.name) +
            '](' +
            m.site +
            ') · ' +
            md(m.maker) +
            ' · ' +
            m.date +
            ' · ' +
            md(m.summary) +
            (m.repository ? ' · [GitHub](' + m.repository + ')' : '') +
            (m.code ? ' · [' + modelsText.code + '](' + m.code + ')' : '') +
            (m.weights ? ' · [' + modelsText.weights + '](' + m.weights + ') · ' + md(m.license || '') : ''),
        )
      }
      lines.push('')
    }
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
