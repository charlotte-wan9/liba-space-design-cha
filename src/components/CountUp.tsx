'use client'

import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  /** Final value to count up to. */
  to: number
  /** Optional string appended after the number (e.g. "%", "x", "+", "hr"). */
  suffix?: string
  /** Optional string shown before any animation starts (e.g. "0x"). */
  placeholder?: string
  /** Animation duration in ms. */
  duration?: number
  /** Decimal places to render. */
  decimals?: number
  className?: string
}

function format(n: number, decimals: number) {
  if (decimals > 0) return n.toFixed(decimals)
  return n >= 1000 ? Math.round(n).toLocaleString('en-US') : String(Math.round(n))
}

/**
 * Counts from 0 → `to` with an ease-out cubic curve once the element scrolls
 * into view. Mirrors the number-animation behaviour from the Momentum design.
 */
export default function CountUp({
  to,
  suffix = '',
  placeholder,
  duration = 1400,
  decimals = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(placeholder ?? `0${suffix}`)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0

    const animate = () => {
      const t0 = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(format(to * eased, decimals) + suffix)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          if (prefersReduced) {
            setDisplay(format(to, decimals) + suffix)
          } else {
            animate()
          }
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, suffix, duration, decimals])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
