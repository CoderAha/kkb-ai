// Guest-only fallback. Configured API actions are rewritten before this route.
const headers = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
}
function disabled() {
  return Response.json(
    { code: 'SERVICE_UNAVAILABLE', error: 'This frontend has no connected API.' },
    { status: 503, headers },
  )
}
export async function GET(_request: Request, { params }: { params: Promise<{ action: string }> }) {
  if ((await params).action === 'me') {
    return Response.json({ user: null, favorites: [], mailConfigured: false }, { headers })
  }
  return disabled()
}
export const POST = disabled
export const PUT = disabled
export const DELETE = disabled
export const PATCH = disabled
