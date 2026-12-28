// Prefer the custom domain, then Vercel's stable production domain.
export function getPublicOrigin(env = process.env) {
  const configured = env.SITE_URL?.trim()
  const candidate = configured && !/localhost|127\.0\.0\.1/.test(configured)
    ? configured
    : env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL
    : env.VERCEL_URL ? 'https://' + env.VERCEL_URL
    : ''
  if (!candidate) return ''
  const url = new URL(candidate)
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be a public origin without a path, query or fragment.')
  }
  return url.origin
}
