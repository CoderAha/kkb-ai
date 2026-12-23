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
      tools,
    },
    { headers: machineHeaders('application/json') },
  )
}
