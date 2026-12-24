import { selectionFor } from '../../lib/specs'
import { directory, machineHeaders } from '../../lib/discovery'
import { site } from '../../lib/ui'
import { langs } from '../../lib/types'

export const dynamic = 'force-dynamic'

export async function GET() {
  const tools = await directory()
  return Response.json(
    {
      version: 1,
      site,
      languages: langs,
      count: tools.length,
      terms: site + '/en/terms',
      tools: tools.map((item) => {
        const tool = { ...item, url: item.website || '' }
        const spec = selectionFor(tool, 'en')
        if (!spec) return item
        const { ai, os, offline, quota, limit, source } = spec
        return {
          ...item,
          selection: {
            ai,
            os,
            offline,
            quota,
            limit,
            source,
            outputs: Object.fromEntries(langs.map((l) => [l, selectionFor(tool, l)?.output])),
          },
        }
      }),
    },
    { headers: machineHeaders('application/json') },
  )
}
