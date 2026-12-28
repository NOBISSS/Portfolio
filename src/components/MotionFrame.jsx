import { useStudioMotion } from '../motion/useStudioMotion.js'
import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MotionFrame({ children }) {
  const root = useRef(null)
  const { pathname } = useLocation()
  useStudioMotion(root, pathname)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        const hero = root.current.querySelectorAll('[data-hero-enter]')
        const orbit = root.current.querySelectorAll('.hero-orbit')
        let introDelay = 0
        try { introDelay = sessionStorage.getItem('portfolio-intro-seen') ? 0 : 1 } catch { /* Storage can be unavailable. */ }
        if (hero.length) gsap.from(hero, { y: 24, opacity: 0, delay: introDelay, duration: 0.75, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity' })
        if (orbit.length) gsap.to(orbit, { rotation: 360, duration: 38, repeat: -1, ease: 'none' })
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 28, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          })
        })
        ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => gsap.set('.page-progress', { scaleX: self.progress }) })
      }, root)
      return () => context.revert()
    })
    return () => media.revert()
  }, [pathname])
  return <div className="motion-frame" ref={root}><div className="page-progress" aria-hidden="true" />{children}</div>
}
