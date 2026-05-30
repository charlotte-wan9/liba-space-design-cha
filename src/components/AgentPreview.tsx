'use client'

import { useEffect, useRef } from 'react'

/**
 * Nova, the always-on AI agent. Overnight actions reveal one by one (oldest
 * first, each earning a lime check), ending on the highlighted "your turn"
 * handoff. Ported from the original feature-preview, re-themed for dark.
 */
export default function AgentPreview() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const evs = Array.from(el.querySelectorAll<HTMLElement>('[data-ev]'))
    const order = evs.slice().reverse() // oldest first
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timers: ReturnType<typeof setTimeout>[] = []

    const showFinal = () => {
      evs.forEach((e) => {
        e.classList.add('show')
        if (!e.classList.contains('needs')) e.classList.add('done')
      })
    }

    const run = () => {
      timers.forEach(clearTimeout)
      timers = []
      evs.forEach((e) => e.classList.remove('show', 'done'))
      order.forEach((e, i) => {
        timers.push(setTimeout(() => e.classList.add('show'), 500 + i * 800))
        if (!e.classList.contains('needs')) {
          timers.push(setTimeout(() => e.classList.add('done'), 500 + i * 800 + 450))
        }
      })
      timers.push(setTimeout(run, 500 + order.length * 800 + 1900))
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
    }
  }, [])

  return (
    <div className="fpv fpv-agent" ref={root}>
      <div className="fpv-card fpv-big">
        <div className="fpv-hd">
          <div className="fpv-ava">N</div>
          <div>
            <div className="fpv-hd-name">Nova <span className="fpv-live">Active</span></div>
            <div className="fpv-hd-sub">Your AI career agent</div>
          </div>
          <span className="fpv-pill-night">◐ Working overnight</span>
        </div>
        <div className="fpv-work-strip">
          <span className="fpv-dots"><i /><i /><i /></span> Nova is working while you sleep
        </div>
        <div className="fpv-feed">
          <div className="fpv-ev needs" data-ev>
            <div className="fpv-ev-ic">!</div>
            <div className="fpv-ev-body">
              <div className="fpv-ev-time">6:30 AM <span className="fpv-turn">Your turn</span></div>
              <div className="fpv-ev-text"><b>Stripe</b> wants a screening call. Pick a time</div>
              <div className="fpv-slots">
                <span className="fpv-slot">Thu 2:00 PM</span>
                <span className="fpv-slot">Fri 10:00 AM</span>
                <span className="fpv-slot more">＋ more</span>
              </div>
            </div>
          </div>
          <div className="fpv-ev" data-ev>
            <div className="fpv-ev-ic">✦</div>
            <div className="fpv-ev-body">
              <div className="fpv-ev-time">3:05 AM</div>
              <div className="fpv-ev-text">Tailored your resume for <b>Stripe</b></div>
            </div>
          </div>
          <div className="fpv-ev" data-ev>
            <div className="fpv-ev-ic">✉</div>
            <div className="fpv-ev-body">
              <div className="fpv-ev-time">1:18 AM</div>
              <div className="fpv-ev-text">Messaged recruiter at <b>Notion</b></div>
            </div>
          </div>
          <div className="fpv-ev" data-ev>
            <div className="fpv-ev-ic">◎</div>
            <div className="fpv-ev-body">
              <div className="fpv-ev-time">11:42 PM</div>
              <div className="fpv-ev-text">Matched <b>9 new roles</b> to your profile</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
