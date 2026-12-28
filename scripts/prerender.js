import { getPublicOrigin } from './site-origin.js'
import { createServer, loadEnv } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const env = { ...loadEnv('production', process.cwd(), ''), ...process.env }
const origin = getPublicOrigin(env)
const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
function head(meta) {
  return [
    '<meta charset="UTF-8" />', '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    '<meta name="theme-color" content="#09090b" />', '<link rel="icon" type="image/png" href="/assets/logo.png" />',
    '<title>' + escape(meta.title) + '</title>',
    ...meta.entries.filter(([, key]) => meta.url || !['og:image', 'og:url', 'twitter:image'].includes(key)).map(([attribute, key, value]) => '<meta data-seo ' + attribute + '="' + escape(key) + '" content="' + escape(value) + '" />'),
    ...(meta.url ? ['<link data-seo rel="canonical" href="' + escape(meta.url) + '" />'] : []),
    '<script data-seo type="application/ld+json">' + JSON.stringify(meta.structured).replaceAll('<', '\\u003c') + '</script>',
  ].join('\n    ')
}
const server = await createServer({ mode: 'production', appType: 'custom', resolve: { alias: [{ find: /^react-router-dom$/, replacement: path.resolve('node_modules/react-router-dom/dist/index.mjs') }, { find: /^react-router$/, replacement: path.resolve('node_modules/react-router/dist/development/index.mjs') }] }, server: { middlewareMode: true }, configLoader: 'runner' })
try {
  const { pageRoutes, getPageMeta, renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
  const template = await readFile('dist/index.html', 'utf8')
  const indexable = []
  for (const route of pageRoutes) {
    const meta = getPageMeta(route, origin)
    if (!meta.noindex) indexable.push(route)
    let html = template.replace(/<head>[\s\S]*?<\/head>/, '<head>\n    ' + head(meta) + '\n  </head>')
      .replace('<div id="root"></div>', '<div id="root">' + renderPage(route) + '</div>')
    // Keep Vite's generated module and stylesheet links from the built head.
    const builtHead = template.match(/<head>([\s\S]*?)<\/head>/)?.[1] || ''
    const assets = [...builtHead.matchAll(/<(?:script\b[^>]*\bsrc=[\s\S]*?<\/script>|link\b[^>]*\brel="(?:stylesheet|modulepreload)"[^>]*>)/g)].map((match) => match[0]).join('\n')
    const analytics = env.CF_ANALYTICS_TOKEN ? '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"' + escape(env.CF_ANALYTICS_TOKEN) + '"}\'></script>' : ''
    html = html.replace('</head>', assets + '\n' + analytics + '\n</head>')
    if (env.VERCEL && route !== '/') {
      const file = path.join('dist', route.slice(1) + '.html')
      await mkdir(path.dirname(file), { recursive: true })
      await writeFile(file, html)
    } else {
      const dir = path.join('dist', ...route.split('/').filter(Boolean))
      await mkdir(dir, { recursive: true })
      await writeFile(path.join(dir, 'index.html'), html)
    }
  }
  await writeFile('dist/404.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found</title></head><body><main><h1>Page not found</h1><a href="/">Return home</a></main></body></html>')
  const robots = 'User-agent: *\nAllow: /\n' + (origin ? '\nSitemap: ' + origin + '/sitemap.xml\n' : '')
  await writeFile('dist/robots.txt', robots)
  if (origin) {
    const urls = indexable.map((route) => '  <url><loc>' + escape(origin + (route === '/' ? '/' : route)) + '</loc></url>').join('\n')
    await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n')
  } else {
    console.warn('Set SITE_URL to your public origin to generate sitemap.xml and canonical URLs.')
  }
  console.log('Prerendered ' + pageRoutes.length + ' pages.')
} finally { await server.close() }
