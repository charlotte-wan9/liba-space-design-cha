'use client'

import { useEffect } from 'react'

/**
 * Mounts once and tracks the pointer over any `[data-spotlight]` element,
 * writing the local cursor position to `--mx` / `--my` so a CSS radial glow
 * can follow it. One delegated listener (rAF-throttled) covers every card.
 * Skipped on touch devices, where hover has no meaning.
 */
export default function CursorGlow() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    let raf = 0
    let target: HTMLElement | null = null
    let px = 0
    let py = 0

    const flush = () => {
      raf = 0
      if (!target) return
      target.style.setProperty('--mx', `${px}px`)
      target.style.setProperty('--my', `${py}px`)
    }

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-spotlight]')
      if (!el) return
      const r = el.getBoundingClientRect()
      target = el
      px = e.clientX - r.left
      py = e.clientY - r.top
      if (!raf) raf = requestAnimationFrame(flush)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
