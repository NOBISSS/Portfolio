import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { gsap } from 'gsap'

export default function ArtworkViewer({ design, index, count, onClose, onChange }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const animation = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null
      : gsap.fromTo(element.querySelector('.viewer-content'), { opacity: 0, scale: 0.94, y: 12 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' })
    return () => { animation?.kill(); element.close() }
  }, [])
  const move = (direction) => onChange((index + direction + count) % count)
  return <dialog className="artwork-dialog" ref={dialog} onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    onKeyDown={(event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1) }}>
    <div className="viewer-content">
      <div className="viewer-top"><span>{design.category}</span><button onClick={onClose} aria-label="Close artwork viewer"><X size={19} /></button></div>
      <img src={design.image} alt={design.title} />
      <div className="viewer-bottom"><strong>{design.title}</strong><div><button onClick={() => move(-1)} aria-label="Previous artwork"><ArrowLeft size={17} /></button><span>{index + 1} / {count}</span><button onClick={() => move(1)} aria-label="Next artwork"><ArrowRight size={17} /></button></div></div>
    </div>
  </dialog>
}
