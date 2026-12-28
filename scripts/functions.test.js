import test from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'
import lastPlayed from '../api/last-played.js'
import { contactMiddleware } from '../server/contact.js'

function response() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(key, value) { this.headers[key] = value },
    end(value) { this.body = value },
  }
}

test('Vercel contact handler accepts only POST', async () => {
  const res = response()
  await contact({ method: 'GET', headers: {} }, res)
  assert.equal(res.statusCode, 405)
})

test('Vercel listening handler accepts only GET', async () => {
  const res = response()
  await lastPlayed({ method: 'POST', headers: {} }, res)
  assert.equal(res.statusCode, 405)
})

test('contact accepts a parsed Vercel request body', async () => {
  let delivered
  const handler = contactMiddleware(
    () => ({ token: 'test', chatId: 'test' }),
    async (_url, options) => {
      delivered = JSON.parse(options.body)
      return { ok: true, json: async () => ({ ok: true }) }
    },
  )
  const res = response()
  await handler({
    url: '/api/contact',
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: { name: 'Visitor', email: 'visitor@example.com', message: 'Hello' },
  }, res, () => {})
  assert.equal(res.statusCode, 200)
  assert.ok(delivered.text.includes('Hello'))
})
