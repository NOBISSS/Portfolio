import { contactMiddleware } from '../server/contact.js'

const contact = contactMiddleware()

export default function handler(req, res) {
  req.url = '/api/contact'
  return contact(req, res, () => { res.statusCode = 404; res.end() })
}
