// Read-only Spotify metadata endpoint. The deployment supplies a current access token.
export function spotifyMiddleware(getToken = () => process.env.SPOTIFY_ACCESS_TOKEN) {
  let cached
  let expires = 0
  let pending
  async function load(token) {
    const response = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', {
      headers: { Authorization: 'Bearer ' + token },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return { available: false }
    const data = await response.json()
    const item = data.items?.[0]
    const track = item?.track
    if (!track?.name || !track.external_urls?.spotify?.startsWith('https://open.spotify.com/')) return { available: false }
    return { available: true, track: {
      name: track.name,
      artists: (track.artists || []).map((artist) => artist.name).join(', '),
      url: track.external_urls.spotify,
      playedAt: item.played_at,
    } }
  }
  return async (req, res, next) => {
    if (new URL(req.url, 'http://localhost').pathname !== '/api/last-played') return next()
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    if (req.method !== 'GET') { res.statusCode = 405; res.end(JSON.stringify({ available: false })); return }
    const token = getToken()
    if (!token) { res.end(JSON.stringify({ available: false, configured: false })); return }
    try {
      if (!cached || Date.now() >= expires) {
        if (!pending) pending = load(token).catch(() => ({ available: false })).finally(() => { pending = null })
        cached = await pending
        expires = Date.now() + 45000
      }
      res.setHeader('Cache-Control', 'public, max-age=30')
      res.end(JSON.stringify(cached))
    } catch {
      res.end(JSON.stringify({ available: false }))
    }
  }
}
