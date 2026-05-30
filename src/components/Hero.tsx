'use client'

import { useEffect, useRef } from 'react'
import { Zap, Target, FileCheck2 } from 'lucide-react'
import CountUp from './CountUp'

const HERO_IMAGE = '/img/hero/main_image.png'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  // Pointer parallax: the visual scene drifts with the cursor for depth.
  // Decorative, so it's gated off for reduced-motion and touch, and the
  // movement is smoothed by a CSS transition (cheap spring) so it never
  // feels artificially glued to the pointer.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none)').matches
    ) {
      return
    }

    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--hx', (x * 24).toFixed(2))
        el.style.setProperty('--hy', (y * 24).toFixed(2))
      })
    }
    const reset = () => {
      el.style.setProperty('--hx', '0')
      el.style.setProperty('--hy', '0')
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', reset)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', reset)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="mom-hero" id="hero" ref={ref}>
      <div className="mom-wrap mom-hero-grid">
        <div className="mom-hero-copy">
          <div className="mom-tag">
            <span className="mom-blip" />
            <CountUp to={1284} /> roles matched in the last hour
          </div>

          <h1 className="mom-hero-h">
            <span className="mom-hero-line">Stop searching.</span>
            <span className="mom-hero-line">Start <em>landing.</em></span>
          </h1>

          <p className="mom-hero-sub">
            JobNova&apos;s AI scans 50,000+ sources a second, matches the roles built
            for you, and fires off tailored applications before anyone else even
            sees the posting.
          </p>

          <div className="mom-hero-actions">
            <a href="#" className="mom-btn mom-btn-lime mom-btn-lg">Start free</a>
            <a href="#features" className="mom-btn mom-btn-line mom-btn-lg">See how it works</a>
          </div>

          <div className="mom-hero-meta">
            <div className="mom-metric">
              <b><CountUp to={50000} suffix="+" placeholder="0" /></b>
              <span>sources / second</span>
            </div>
            <div className="mom-metric">
              <b><CountUp to={8} suffix="hr" placeholder="0" /></b>
              <span>avg listing freshness</span>
            </div>
            <div className="mom-metric">
              <b><CountUp to={3} suffix="x" placeholder="0x" /></b>
              <span>recruiter visibility</span>
            </div>
          </div>
        </div>

        <div className="mom-hero-visual">
          <div className="mom-ring-line r2" aria-hidden />
          <div className="mom-ring-line" aria-hidden />
          <div className="mom-glow-ring" aria-hidden />
          <img
            className="mom-hero-person"
            src={HERO_IMAGE}
            alt="Professional landing interviews with JobNova's AI agent"
          />
          <div className="mom-hud mom-hud-1">
            <span className="mom-hud-ic"><Zap size={16} strokeWidth={2.4} /></span>
            <div>Auto-applied<small>12 today · 0 effort</small></div>
          </div>
          <div className="mom-hud mom-hud-2">
            <span className="mom-hud-ic"><Target size={16} strokeWidth={2.4} /></span>
            <div>94% match<small>Design Intern · Figma</small></div>
          </div>
          <div className="mom-hud mom-hud-3">
            <span className="mom-hud-ic"><FileCheck2 size={16} strokeWidth={2.4} /></span>
            <div>ATS-optimized<small>Auto-tuned · every apply</small></div>
          </div>
        </div>
      </div>
    </header>
  )
}
