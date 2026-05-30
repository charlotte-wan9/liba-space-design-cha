'use client'

import { useEffect, useRef } from 'react'

const CHIPS = ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Accessibility']
const C = 2 * Math.PI * 40 // ring circumference

/**
 * ATS resume optimizer. Multi-step loop: scan → inject keywords → optimized.
 * The ring climbs 62 → 98% and shifts amber → lime as it crosses into a strong
 * match. Ported from the original feature-preview, re-themed for the dark canvas.
 */
export default function ResumePreview() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const arc = el.querySelector<SVGCircleElement>('[data-arc]')!
    const num = el.querySelector<HTMLElement>('[data-num]')!
    const status = el.querySelector<HTMLElement>('[data-status]')!
    const btn = el.querySelector<HTMLElement>('[data-btn]')!
    const chips = Array.from(el.querySelectorAll<HTMLElement>('[data-chip]'))
    const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-line]'))

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timers: ReturnType<typeof setTimeout>[] = []
    let raf = 0

    const count = (to: number, ms: number) => {
      const start = performance.now()
      const from = parseInt(num.textContent || '0', 10)
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / ms)
        num.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }

    const showFinal = () => {
      arc.style.transition = 'none'
      arc.style.strokeDashoffset = String(C * (1 - 0.98))
      arc.classList.add('is-good')
      num.textContent = '98'
      status.innerHTML = '<span class="fpv-ck">✓</span> ATS-optimized'
      btn.classList.add('show')
      chips.forEach((c) => c.classList.add('on'))
      lines.forEach((l) => l.classList.add('lit'))
    }

    const run = () => {
      timers.forEach(clearTimeout)
      timers = []
      arc.style.transition = 'none'
      arc.style.strokeDashoffset = String(C * (1 - 0.62))
      arc.classList.remove('is-good')
      num.textContent = '62'
      status.textContent = 'Scanning resume…'
      btn.classList.remove('show')
      chips.forEach((c) => c.classList.remove('on'))
      lines.forEach((l) => l.classList.remove('lit'))

      const t = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms))

      t(700, () => {
        status.textContent = 'Injecting keywords…'
        arc.style.transition = 'stroke-dashoffset 2.3s cubic-bezier(.22,1,.36,1), stroke .8s ease'
        arc.style.strokeDashoffset = String(C * (1 - 0.98))
        count(98, 2300)
      })
      t(1500, () => arc.classList.add('is-good'))
      chips.forEach((c, i) => t(900 + i * 330, () => c.classList.add('on')))
      t(1100, () => lines[0]?.classList.add('lit'))
      t(1700, () => lines[1]?.classList.add('lit'))
      t(3700, () => {
        status.innerHTML = '<span class="fpv-ck">✓</span> ATS-optimized'
        btn.classList.add('show')
      })
      t(6300, run)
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
    <div className="fpv fpv-resume" ref={root}>
      <div className="fpv-card fpv-doc">
        <div className="fpv-doc-name">Charlie James</div>
        <div className="fpv-doc-role">Product Designer</div>
        <div className="fpv-doc-tailor">Tailoring for <b>Stripe</b></div>
        <div className="fpv-doc-sep" />
        <div className="fpv-doc-sec">Skills matched to role</div>
        <div className="fpv-chips">
          {CHIPS.map((c) => (
            <span className="fpv-chip" data-chip key={c}><span className="fpv-dot">+</span>{c}</span>
          ))}
        </div>
        <div className="fpv-doc-sec" style={{ marginTop: '6%' }}>Experience</div>
        <div className="fpv-exp-row">
          <span className="fpv-exp-role">Product Designer · Acme</span>
          <span className="fpv-exp-date">Since 2024</span>
        </div>
        <div className="fpv-line fpv-w90" data-line />
        <div className="fpv-line fpv-w80" data-line />
        <div className="fpv-line fpv-w60" />
      </div>

      <div className="fpv-ats-card">
        <div className="fpv-ring">
          <svg viewBox="0 0 100 100">
            <circle className="fpv-ring-track" cx="50" cy="50" r="40" fill="none" strokeWidth="11" />
            <circle
              data-arc
              className="fpv-arc"
              cx="50" cy="50" r="40" fill="none" strokeWidth="11" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C}
            />
          </svg>
          <div className="fpv-ring-num">
            <span className="fpv-nv"><b data-num>62</b><span className="fpv-pct">%</span></span>
          </div>
        </div>
        <div className="fpv-ats-info">
          <div className="fpv-ats-cap">ATS match score</div>
          <div className="fpv-ats-status" data-status>Scanning…</div>
          <button className="fpv-ats-btn" data-btn>Apply with tailored resume →</button>
        </div>
      </div>
    </div>
  )
}
