'use client'

import { useEffect, useRef } from 'react'

const GOAL = 300
const START = 268

const ROWS = [
  { logo: 'N', co: '#000000', role: 'Product Designer', sub: 'Notion · San Francisco · Remote', match: '95%' },
  { logo: 'S', co: '#635bff', role: 'UX Designer', sub: 'Stripe · San Francisco · Hybrid', match: '92%' },
  { logo: 'F', co: '#0d99ff', role: 'Product Designer, Growth', sub: 'Figma · New York · Hybrid', match: '89%' },
  { logo: 'L', co: '#5e6ad2', role: 'Senior UX Designer', sub: 'Linear · Remote', match: '86%' },
]

/**
 * Auto-apply queue working through itself: each row flips Applying… → ✓ Applied,
 * the counter ticks up and the lime bar fills toward the plan's 300. Ported from
 * the original feature-preview, re-themed for dark.
 */
export default function AutoApplyPreview() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const rows = Array.from(el.querySelectorAll<HTMLElement>('[data-row]'))
    const countEl = el.querySelector<HTMLElement>('[data-count]')!
    const bar = el.querySelector<HTMLElement>('[data-bar]')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timers: ReturnType<typeof setTimeout>[] = []
    let raf = 0

    const bump = (to: number) => {
      const start = performance.now()
      const from = parseInt(countEl.textContent || '0', 10)
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 500)
        countEl.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }

    const showFinal = () => {
      rows.forEach((r) => r.classList.add('applied'))
      const final = START + rows.length
      countEl.textContent = String(final)
      bar.style.width = (final / GOAL) * 100 + '%'
    }

    const run = () => {
      timers.forEach(clearTimeout)
      timers = []
      rows.forEach((r) => r.classList.remove('applied'))
      countEl.textContent = String(START)
      bar.style.width = '0%'
      timers.push(setTimeout(() => { bar.style.width = (START / GOAL) * 100 + '%' }, 150))
      rows.forEach((r, i) => {
        timers.push(setTimeout(() => {
          r.classList.add('applied')
          const v = START + 1 + i
          bump(v)
          bar.style.width = (v / GOAL) * 100 + '%'
        }, 800 + i * 850))
      })
      timers.push(setTimeout(run, 800 + rows.length * 850 + 1900))
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        if (reduce) showFinal()
        else run()
      },
      { threshold: 0.3 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="fpv fpv-apply" ref={root}>
      <div className="fpv-card fpv-big">
        <div className="fpv-counter">
          <div className="fpv-counter-top">
            <div className="fpv-counter-left">
              <div className="fpv-counter-cap">Applications sent this month</div>
              <div className="fpv-counter-row">
                <span className="fpv-counter-num" data-count>{START}</span>
                <span className="fpv-counter-goal">/ {GOAL} in your plan</span>
              </div>
            </div>
            <span className="fpv-toggle"><span className="fpv-sw" /> Auto-apply ON</span>
          </div>
          <div className="fpv-bar"><div className="fpv-bar-fill" data-bar /></div>
        </div>
        <div className="fpv-rows">
          {ROWS.map((r) => (
            <div className="fpv-row" data-row key={r.role}>
              <div className="fpv-logo" style={{ background: r.co }}>{r.logo}</div>
              <div className="fpv-row-main">
                <div className="fpv-row-role">{r.role}</div>
                <div className="fpv-row-co">{r.sub}</div>
              </div>
              <span className="fpv-row-match">{r.match}</span>
              <span className="fpv-stat">
                <span className="fpv-x"><span className="fpv-spin">Applying…</span></span>
                <span className="fpv-c">✓ Applied</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
