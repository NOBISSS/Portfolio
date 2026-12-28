import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getPageMeta } from '../seo.js'

export default function PageMetadata() {
  const { pathname } = useLocation()
  const origin = useRef(typeof window === 'undefined' ? '' : (() => {
    const canonical = document.querySelector('link[rel="canonical"]')?.href
    return canonical ? new URL(canonical).origin : window.location.origin
  })())
  useEffect(() => {
    const meta = getPageMeta(pathname, origin.current)
    document.title = meta.title
    document.head.querySelectorAll('[data-seo], link[rel="canonical"]').forEach((node) => node.remove())
    for (const [attribute, key, value] of meta.entries) {
      const tag = document.createElement('meta')
      tag.setAttribute(attribute, key)
      tag.content = value
      tag.dataset.seo = ''
      document.head.append(tag)
    }
    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = meta.url
    canonical.dataset.seo = ''
    document.head.append(canonical)
    const json = document.createElement('script')
    json.type = 'application/ld+json'
    json.dataset.seo = ''
    json.textContent = JSON.stringify(meta.structured)
    document.head.append(json)
  }, [pathname])
  return null
}
