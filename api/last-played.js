import { spotifyMiddleware } from '../server/spotify.js'

const spotify = spotifyMiddleware()

export default function handler(req, res) {
  req.url = '/api/last-played'
  return spotify(req, res, () => { res.statusCode = 404; res.end() })
}
