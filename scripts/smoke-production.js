import { getPublicOrigin } from './site-origin.js'
import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

let child
let base = process.env.TEST_BASE_URL?.replace(/\/$/, '')
try {
  if (!base) {
    child = spawn(process.execPath, ['server/index.js'], {
      env: { ...process.env, PORT: '0' },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    base = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Server startup timed out')), 15000)
      child.once('error', (error) => { clearTimeout(timer); reject(error) })
      child.once('exit', (code) => { clearTimeout(timer); reject(new Error('Server exited: ' + code)) })
      child.stdout.on('data', (chunk) => {
        const match = chunk.toString().match(/Portfolio listening on port (\d+)/)
        if (match) { clearTimeout(timer); resolve('http://127.0.0.1:' + match[1]) }
      })
      child.stderr.on('data', (chunk) => process.stderr.write(chunk))
    })
  }
  for (const [route, expected] of [
    ['/', 'Parth Chauhan'],
    ['/work', 'Work'],
    ['/projects', 'Projects'],
    ['/blog', 'Blog'],
    ['/resume', 'Resume'],
  ]) {
    const response = await fetch(base + route)
    const html = await response.text()
    assert.equal(response.status, 200, route)
    assert.ok(html.includes(expected), route + ' content')
    assert.ok(html.includes('og:title') && html.includes('application/ld+json'), route + ' metadata')
    console.log('OK', route)
  }
  const robots = await fetch(base + '/robots.txt')
  assert.equal(robots.status, 200)
  assert.ok((await robots.text()).includes('User-agent:'))
  if (process.env.TEST_BASE_URL || getPublicOrigin()) {
    const sitemap = await fetch(base + '/sitemap.xml')
    assert.equal(sitemap.status, 200, 'sitemap')
    assert.ok((await sitemap.text()).includes('<urlset'), 'sitemap XML')
  }
  const missing = await fetch(base + '/page-that-does-not-exist')
  assert.equal(missing.status, 404, 'unknown page')
  console.log('Production smoke checks passed')
} finally {
  child?.kill()
}
