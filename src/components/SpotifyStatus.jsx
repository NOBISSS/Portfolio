import PlaylistEmbed from './PlaylistEmbed.jsx'
import { useEffect, useState } from 'react'
import { ArrowUpRight, AudioLines } from 'lucide-react'
import { listening } from '../content/listening.js'

export default function SpotifyStatus() {
  const [track, setTrack] = useState(null)
  useEffect(() => {
    let mounted = true
    let controller
    const refresh = async () => {
      if (document.hidden) return
      controller?.abort()
      controller = new AbortController()
      try {
        const response = await fetch('/api/last-played', { signal: controller.signal })
        if (!response.ok) return
        const data = await response.json()
        if (mounted) setTrack(data.track || null)
      } catch { /* The curated card remains available without an API connection. */ }
    }
    refresh()
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => { mounted = false; controller?.abort(); clearInterval(timer); document.removeEventListener('visibilitychange', refresh) }
  }, [])
  const selected = track || (listening.title && listening.url ? listening : null)
  const contents = <><span className="studio-disc" aria-hidden="true"><AudioLines size={18} /></span><span className="listening-copy"><small>{track ? 'Last played' : selected ? 'Studio playlist' : 'In the studio'}</small><b>{selected ? selected.name || selected.title : listening.studioStatus}</b>{selected?.artists || selected?.artist ? <em>{selected.artists || selected.artist}</em> : null}</span>{selected && <ArrowUpRight size={15} />}</>
  const card = selected
    ? <a className="listening-card" href={selected.url} target="_blank" rel="noreferrer">{contents}</a>
    : <div className="listening-card">{contents}</div>
  return <div className="listening-widget">{card}<PlaylistEmbed /></div>
}
