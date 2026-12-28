import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import App from './App.jsx'
export { pageRoutes, getPageMeta } from './seo.js'

export function renderPage(path) {
  return renderToString(<StaticRouter location={path}><MDXProvider><App /></MDXProvider></StaticRouter>)
}
