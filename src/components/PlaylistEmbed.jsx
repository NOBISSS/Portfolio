import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { listening } from '../content/listening.js'

export default function PlaylistEmbed() {
  const [open, setOpen] = useState(false)
  if (!listening.playlistEmbedUrl) return null
  return <div className="playlist-embed">
    <button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}{open ? 'Hide player' : 'Open playlist player'}</button>
    {open && <iframe title="Studio playlist" src={listening.playlistEmbedUrl} height="152" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />}
  </div>
}
