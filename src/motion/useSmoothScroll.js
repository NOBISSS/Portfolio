import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'

// Preserve native touch, keyboard, zoom and nested scrolling behavior.
export function useSmoothScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let target = window.scrollY
    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      target = window.scrollY
    }
    const tick = () => {
      const distance = target - window.scrollY
      if (Math.abs(distance) < 4) {
        window.scrollTo({ top: target, behavior: 'instant' })
        frame = 0
        return
      }
      window.scrollTo({ top: window.scrollY + distance * 0.22, behavior: 'instant' })
      frame = requestAnimationFrame(tick)
    }
    const wheel = (event) => {
      if (!preference.matches || event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable || event.deltaX) return
      let node = event.target
      while (node instanceof Element && node !== document.body) {
        const style = getComputedStyle(node)
        if (node.matches('dialog, [role="dialog"], textarea, select') || (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1)) return
        node = node.parentElement
      }
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      if (!frame) target = window.scrollY
      const next = Math.max(0, Math.min(max, target + event.deltaY * unit))
      if (next === target && !frame) return
      event.preventDefault()
      target = next
      if (!frame) frame = requestAnimationFrame(tick)
    }
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('pointerdown', stop, { passive: true })
    window.addEventListener('keydown', stop)
    window.addEventListener('popstate', stop)
    preference.addEventListener('change', stop)
    return () => {
      stop()
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('keydown', stop)
      window.removeEventListener('popstate', stop)
      preference.removeEventListener('change', stop)
    }
  }, [pathname])
}
