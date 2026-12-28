import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

function shouldShow() {
  try {
    return !sessionStorage.getItem('portfolio-intro-seen') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch { return false }
}

export default function IntroLoader() {
  const [visible, setVisible] = useState(shouldShow)
  const root = useRef(null)
  useLayoutEffect(() => {
    if (!visible || !root.current) return
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: () => {
        try { sessionStorage.setItem('portfolio-intro-seen', '1') } catch { /* Storage can be unavailable. */ }
        setVisible(false)
      } })
      timeline.fromTo('.intro-mark', { scale: 0.72, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.55, ease: 'back.out(1.5)' })
        .to('.intro-line-fill', { scaleX: 1, duration: 0.65, ease: 'power2.inOut' }, 0.12)
        .to('.intro-mark', { y: -24, opacity: 0, duration: 0.28, ease: 'power2.in' }, 0.85)
        .to(root.current, { yPercent: -100, duration: 0.55, ease: 'power3.inOut' }, 0.95)
    }, root)
    return () => context.revert()
  }, [visible])
  if (!visible) return null
  return <div className="intro-loader" ref={root} aria-hidden="true">
    <div className="intro-mark">P<span>.</span></div>
    <div className="intro-line"><i className="intro-line-fill" /></div>
    <div className="intro-caption">PARTH CHAUHAN / PORTFOLIO</div>
  </div>
}
