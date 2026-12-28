import { Expand } from 'lucide-react'
import { useCardTilt } from '../motion/useCardTilt.js'

export default function ArtworkCard({ design, index, onOpen }) {
  const tilt = useCardTilt()
  return <button className="artwork-card" {...tilt} data-reveal onClick={() => onOpen(index)} aria-label={'View ' + design.title}>
    <div className="artwork-image"><img src={design.image} alt="" loading="lazy" /><span className="artwork-expand"><Expand size={16} /></span></div>
    <div className="artwork-caption"><span>{design.title}</span><small>{design.category}</small></div>
  </button>
}
