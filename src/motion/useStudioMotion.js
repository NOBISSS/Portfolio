import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'

export function useStudioMotion(root, pathname) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const art = root.current?.querySelector('.hero-art')
      if (!art) return
      const portrait = art.querySelector('.hero-art-inner')
      const move = (event) => {
        if (event.pointerType !== 'mouse') return
        const rect = art.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        gsap.to(portrait, { x: x * 16, y: y * 16, rotation: -7 + x * 8, duration: 0.45, ease: 'power2.out', overwrite: 'auto' })
      }
      const leave = () => gsap.to(portrait, { x: 0, y: 0, rotation: -7, duration: 0.7, ease: 'power3.out', overwrite: 'auto' })
      art.addEventListener('pointermove', move)
      art.addEventListener('pointerleave', leave)
      const drift = gsap.to(art.querySelector('.hero-art-number'), {
        y: -18, ease: 'none',
        scrollTrigger: { trigger: art, start: 'top 25%', end: 'bottom top', scrub: 0.7 },
      })
      return () => {
        art.removeEventListener('pointermove', move)
        art.removeEventListener('pointerleave', leave)
        drift.scrollTrigger?.kill()
        drift.kill()
        gsap.killTweensOf(portrait)
        gsap.set(portrait, { clearProps: 'transform' })
      }
    })
    return () => media.revert()
  }, [root, pathname])
}
