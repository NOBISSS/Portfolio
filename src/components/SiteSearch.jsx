import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { navigation } from '../content/navigation.js'

const posts = Object.values(import.meta.glob('../content/blog/*.mdx', { eager: true, import: 'meta' }))
const projects = Object.values(import.meta.glob('../content/projects/*.mdx', { eager: true, import: 'meta' }))
const entries = [
  ...navigation.map((item) => ({ title: item.label, href: item.href, type: 'Page' })),
  ...posts.map((item) => ({ title: item.title, href: '/blog/' + item.slug, type: 'Blog' })),
  ...projects.map((item) => ({ title: item.title, href: '/projects/' + item.slug, type: 'Project' })),
]

export default function SiteSearch({ onClose }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  const results = entries.filter((item) => (item.title + ' ' + item.type).toLowerCase().includes(query.trim().toLowerCase()))
  return <dialog ref={dialog} className="site-search" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="search-inner">
      <div className="search-input"><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, projects, posts…" aria-label="Search portfolio" /><button onClick={onClose} aria-label="Close search"><X size={17} /></button></div>
      <div className="search-results">{results.length ? results.map((item) => <Link key={item.href} to={item.href} onClick={onClose}><span>{item.title}<small>{item.type}</small></span><ArrowUpRight size={15} /></Link>) : <p>No matching results.</p>}</div>
    </div>
  </dialog>
}
