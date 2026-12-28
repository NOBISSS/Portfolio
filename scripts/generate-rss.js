import { getPublicOrigin } from './site-origin.js'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const blog = path.join(root, 'src', 'content', 'blog')
const siteUrl = getPublicOrigin() || 'http://localhost:5173'
const escapeXml = (value = '') => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')
function field(source, name) {
  const match = source.match(new RegExp('^\\s*' + name + ':\\s*([\'"])(.*?)\\1\\s*,?\\s*$', 'm'))
  return match?.[2] || ''
}
const files = (await readdir(blog)).filter((name) => name.endsWith('.mdx'))
const posts = await Promise.all(files.map(async (name) => {
  const source = await readFile(path.join(blog, name), 'utf8')
  return Object.fromEntries(['slug', 'title', 'description', 'date'].map((key) => [key, field(source, key)]))
}))
const items = posts.filter((post) => post.slug && post.title).sort((a, b) => new Date(b.date) - new Date(a.date))
const xmlItems = items.map((post) => {
  const url = siteUrl + '/blog/' + encodeURIComponent(post.slug)
  return '    <item><title>' + escapeXml(post.title) + '</title><link>' + escapeXml(url) + '</link><guid>' + escapeXml(url) + '</guid><description>' + escapeXml(post.description) + '</description></item>'
}).join('\n')
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n  <title>Parth Chauhan — Blog</title>\n  <link>' + escapeXml(siteUrl + '/blog') + '</link>\n  <description>Notes on development and design.</description>\n  <language>en</language>\n' + xmlItems + '\n</channel></rss>\n'
await writeFile(path.join(root, 'public', 'rss.xml'), xml, 'utf8')
console.log('Generated RSS feed with ' + items.length + ' posts.')
