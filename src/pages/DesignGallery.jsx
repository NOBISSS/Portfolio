import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { designs, instagramUrl } from '../content/designs.js'
import ArtworkCard from '../components/ArtworkCard.jsx'
import ArtworkViewer from '../components/ArtworkViewer.jsx'

const filters = ['All work', ...new Set(designs.map((design) => design.category))]

export default function DesignGallery() {
  const [filter, setFilter] = useState('All work')
  const [selected, setSelected] = useState(null)
  const visible = designs.map((design, index) => ({ design, index })).filter(({ design }) => filter === 'All work' || design.category === filter)
  return <main className="subpage gallery-page">
    <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
    <div className="gallery-heading" data-hero-enter><div><p className="eyebrow">Visual portfolio</p><h1 className="subpage-title">Graphic Design<span>.</span></h1></div>
      <a className="button button-secondary" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={16} />@p4rth_gfx<ArrowUpRight size={14} /></a></div>
    <p className="subpage-intro">Creator thumbnails, digital portraits and visual artwork.</p>
    <div className="gallery-filters" aria-label="Filter artwork">{filters.map((item) => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <div className="artwork-grid">{visible.map(({ design, index }) => <ArtworkCard key={design.image} design={design} index={index} onOpen={setSelected} />)}</div>
    {selected !== null && <ArtworkViewer design={designs[selected]} index={selected} count={designs.length} onClose={() => setSelected(null)} onChange={setSelected} />}
  </main>
}
