import { useRef } from 'react'
import { gsap } from 'gsap'

export function useCardTilt() {
  const ref = useRef(null)
  const enabled = () => window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches
  const onPointerMove = (event) => {
    if (!enabled() || !ref.current) return
    const box = ref.current.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    gsap.to(ref.current, { rotationY: x * 7, rotationX: -y * 7, transformPerspective: 900, duration: 0.35, overwrite: 'auto' })
  }
  const onPointerLeave = () => {
    if (ref.current) gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.55, ease: 'power3.out', overwrite: 'auto' })
  }
  return { ref, onPointerMove, onPointerLeave }
}
