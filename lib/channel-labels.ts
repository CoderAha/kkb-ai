// Only accept short campaign labels and DNS names. Never parse or store a full URL.
// Exclude addresses, long identifiers, credentials and reserved classifications.
const identifier =
  /\d{7}|(?:\d{1,3}\.){3}\d{1,3}|[0-9a-f]{16}|[a-z0-9]{30}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
const privateHost =
  /(^|\.)(kkb\.ai|localhost|local|localdomain|lan|home|internal|invalid|test|example|onion|arpa|private|corp)$/i
export function tag(value = '') {
  if (
    !/^[a-z][a-z0-9._-]{0,47}$/i.test(value) ||
    /^(direct|unknown)$/i.test(value) ||
    value.includes('..') ||
    /^(?:token|bearer|password|session|secret|auth|sk|ghp|api[_.-]?key)[_.-]/i.test(value) ||
    identifier.test(value) ||
    privateHost.test(value)
  )
    return ''
  return value.toLowerCase()
}
export function externalHost(value: string, ownHost: string) {
  if (!value || value.length > 128 || !/^[A-Za-z0-9.-]+$/.test(value)) return ''
  const host = value.toLowerCase().replace(/^www\./, '')
  const labels = host.split('.')
  if (
    labels.length < 2 ||
    !/^[a-z]{2,24}$/.test(labels.at(-1)!) ||
    labels.some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
    (privateHost.test(host) && host !== 'fh6.kkb.ai') ||
    identifier.test(host) ||
    host === ownHost.toLowerCase().replace(/^www\./, '')
  )
    return ''
  return host
}
