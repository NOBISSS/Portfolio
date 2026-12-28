import { useEffect, useState } from 'react'
import { List, Minus, Plus, Type, X } from 'lucide-react'

const defaults = { body: 17, h1: 52, h2: 30, h3: 23 }
const increments = { body: 1, h1: 2, h2: 1, h3: 1 }
const slugify = (text) => text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')

export const defaultReaderSizes = defaults

export default function BlogReaderTools({ title, sizes, setSizes }) {
  const [headings, setHeadings] = useState([])
  const [activeHeading, setActiveHeading] = useState('')
  const [progress, setProgress] = useState(0)
  const [showControls, setShowControls] = useState(false)
  const [showContents, setShowContents] = useState(false)

  useEffect(() => {
    const article = document.querySelector('.blog-article')
    if (!article) return
    const nodes = [...article.querySelectorAll('h2, h3')]
    const items = nodes.map((node, index) => {
      const id = node.id || `${slugify(node.textContent)}-${index}`
      node.id = id
      return { id, title: node.textContent, level: Number(node.tagName.slice(1)) }
    })
    setHeadings(items)
    setActiveHeading(items[0]?.id || '')

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) setActiveHeading(visible[0].target.id)
    }, { rootMargin: '-12% 0px -72% 0px' })
    nodes.forEach((node) => observer.observe(node))

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [title])

  useEffect(() => {
    if (!showContents) return
    const onKeyDown = (event) => { if (event.key === 'Escape') setShowContents(false) }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [showContents])

  const adjust = (key, direction) => setSizes((current) => ({ ...current, [key]: Math.min(76, Math.max(key === 'body' ? 13 : 17, current[key] + increments[key] * direction)) }))
  return <>
    <aside className="reader-type-tools" aria-label="Article text size controls">
      <button className="reader-tool-toggle" onClick={() => setShowControls(!showControls)} aria-expanded={showControls} aria-label="Adjust article text size" title="Text size"><Type size={17} /></button>
      {showControls && <div className="reader-type-panel">
        <div className="reader-tools-title"><span>Text size</span><button onClick={() => setShowControls(false)} aria-label="Close text controls"><X size={14} /></button></div>
        {[["body", "Body"], ["h1", "H1"], ["h2", "H2"], ["h3", "H3"]].map(([key, label]) => <div className="reader-size-row" key={key}>
          <span>{label}</span><button onClick={() => adjust(key, -1)} aria-label={`Decrease ${label} size`}><Minus size={13} /></button><output>{sizes[key]}</output><button onClick={() => adjust(key, 1)} aria-label={`Increase ${label} size`}><Plus size={13} /></button>
        </div>)}
        <button className="reader-reset" onClick={() => setSizes(defaults)}>Reset sizes</button>
      </div>}
    </aside>
    {headings.length > 0 && <button className="reading-progress-pill" onClick={() => setShowContents(true)} aria-label="Open table of contents">
      <span className="progress-dot" /><span className="progress-heading">{headings.find((heading) => heading.id === activeHeading)?.title || 'Table of contents'}</span>
      <span className="progress-ring" style={{ '--progress': `${progress}%` }} aria-label={`${Math.round(progress)} percent read`} />
      <List className="progress-list-icon" size={15} />
    </button>}
    {showContents && <div className="contents-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowContents(false) }}>
      <section className="contents-dialog" role="dialog" aria-modal="true" aria-label="Table of contents">
        <div className="contents-heading">TABLE OF CONTENTS<button onClick={() => setShowContents(false)} aria-label="Close table of contents"><X size={16} /></button></div>
        <nav>{headings.map((heading) => <a key={heading.id} className={`${heading.level === 3 ? 'nested' : ''} ${activeHeading === heading.id ? 'current' : ''}`} href={`#${heading.id}`} onClick={() => setShowContents(false)}>{heading.title}{activeHeading === heading.id && <i />}</a>)}</nav>
        <div className="contents-progress"><span className="progress-dot" /><span>{headings.find((heading) => heading.id === activeHeading)?.title || 'Reading'}</span><span className="progress-ring" style={{ '--progress': `${progress}%` }} /></div>
      </section>
    </div>}
  </>
}
