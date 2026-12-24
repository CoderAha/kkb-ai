// Origins are configured by the operator at build time. Never take a destination from a request.
function origin(value, api = false) {
  if (!value) return ''
  const u = new URL(value)
  const local = u.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(u.hostname)
  if (
    (u.protocol !== 'https:' && !local) ||
    u.username ||
    u.password ||
    u.pathname !== '/' ||
    u.hash ||
    u.search ||
    u.hostname.endsWith('.')
  )
    throw new Error('Configure an HTTPS origin without credentials or a path. HTTP is limited to loopback.')
  if (api && (u.hostname === 'kkb.ai' || u.hostname.endsWith('.kkb.ai')))
    throw new Error('Use an API origin you control. The production KKB.ai service is separate.')
  return u.origin
}
const api = origin(process.env.KKB_API_ORIGIN, true)
const site = origin(process.env.KKB_SITE_ORIGIN)
if (api && site === api) throw new Error('The API and UI origins must differ.')
const actions = [
  'me',
  'dashboard',
  'admin',
  'login',
  'register',
  'captcha',
  'resend',
  'forgot',
  'reset',
  'verify',
  'password',
  'logout',
  'favorite',
  'event',
  'submit',
  'review',
  'moderate',
  'conversions',
  'seo',
]
const dev = process.env.NODE_ENV === 'development'
const config = {
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 3 },
  env: {
    NEXT_PUBLIC_KKB_HAS_API: api ? '1' : '0',
    NEXT_PUBLIC_KKB_SITE: site || 'https://kkb.ai',
  },
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: true }]
  },
  async rewrites() {
    return {
      beforeFiles: api
        ? actions.map((key) => ({ source: '/api/' + key, destination: api + '/api/' + key }))
        : [],
    }
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'" +
              (dev ? " 'unsafe-eval'" : '') +
              "; img-src 'self' data: https:; connect-src 'self'" +
              (dev ? ' ws://localhost:* ws://127.0.0.1:*' : ''),
          },
          ...(!site ? [{ key: 'X-Robots-Tag', value: 'noindex' }] : []),
        ],
      },
    ]
  },
}
export default config
