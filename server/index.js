import { existsSync } from 'node:fs'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spotifyMiddleware } from './spotify.js'
import { contactMiddleware } from './contact.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const app = express()
app.disable('x-powered-by')
app.use(spotifyMiddleware())
app.use(contactMiddleware())
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }))
// Vercel builds use clean .html files alongside nested route folders.
app.get(['/work', '/projects', '/blog', '/design', '/resume', '/contact'], (req, res, next) => {
  const file = path.join(root, 'dist', req.path.slice(1) + '.html')
  if (existsSync(file)) return res.sendFile(file)
  next()
})
app.use(express.static(path.join(root, 'dist'), { extensions: ['html'] }))
app.get(/.*/, (_req, res) => res.status(404).sendFile(path.join(root, 'dist', '404.html')))
const port = Number(process.env.PORT || 3000)
const server = app.listen(port, () => console.log('Portfolio listening on port ' + server.address().port))
