function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

function readBody(req) {
  if (req.body !== undefined) {
    return Promise.resolve(typeof req.body === 'string' ? JSON.parse(req.body) : req.body)
  }
  return new Promise((resolve, reject) => {
    let body = ''
    let tooLarge = false
    req.setEncoding('utf8')
    req.on('data', (chunk) => {
      if (tooLarge) return
      body += chunk
      if (body.length > 12000) { tooLarge = true; reject(new Error('Request too large')) }
    })
    req.on('end', () => { if (!tooLarge) { try { resolve(JSON.parse(body)) } catch { reject(new Error('Invalid JSON')) } } })
    req.on('error', reject)
  })
}

export function contactMiddleware(getConfig = () => ({
  token: process.env.TELEGRAM_BOT_TOKEN,
  chatId: process.env.TELEGRAM_CHAT_ID,
}), deliver = fetch) {
  return async (req, res, next) => {
    if (new URL(req.url, 'http://localhost').pathname !== '/api/contact') return next()
    if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' })
    if (!req.headers['content-type']?.includes('application/json')) return send(res, 415, { error: 'Expected JSON.' })
    const { token, chatId } = getConfig()
    if (!token || !chatId) return send(res, 503, { error: 'Contact form is temporarily unavailable.' })
    let input
    try { input = await readBody(req) } catch { return send(res, 400, { error: 'Invalid message.' }) }
    const name = typeof input?.name === 'string' ? input.name.trim() : ''
    const email = typeof input?.email === 'string' ? input.email.trim() : ''
    const message = typeof input?.message === 'string' ? input.message.trim() : ''
    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 3000) {
      return send(res, 400, { error: 'Please check your name, email and message.' })
    }
    try {
      const response = await deliver('https://api.telegram.org/bot' + token + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: 'Portfolio contact message\nName: ' + name + '\nEmail: ' + email + '\n\n' + message }),
        signal: AbortSignal.timeout(10000),
      })
      const result = await response.json()
      if (!response.ok || !result.ok) return send(res, 502, { error: 'Message delivery failed. Please try again.' })
      return send(res, 200, { ok: true })
    } catch {
      return send(res, 502, { error: 'Message delivery failed. Please try again.' })
    }
  }
}
