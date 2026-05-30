'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import ResumePreview from './ResumePreview'
import AgentPreview from './AgentPreview'
import AutoApplyPreview from './AutoApplyPreview'

const LottiePlayer = dynamic(
  () => import('@lottiefiles/react-lottie-player').then((mod) => mod.Player),
  { ssr: false },
)

type Feature = {
  id: string
  label: string
  title: string
  body: string
  duration: number
  lottie?: string
}

const FEATURES: Feature[] = [
  {
    id: 'notification',
    label: 'Instant job notifications',
    title: 'Be first, before the listing goes public',
    body: 'A neural net scans 50,000+ sources per second. Precision-matched alerts arrive before the job hits public boards, a critical head start every time.',
    duration: 8620,
    lottie: '/animations/Instant Job Notification.json',
  },
  {
    id: 'agent',
    label: 'AI agent support',
    title: 'A career advocate that never clocks out',
    body: 'A persistent agent that learns your goals, handles recruiter outreach, and runs your entire pipeline overnight. The irreversible calls stay with you.',
    duration: 6500,
  },
  {
    id: 'resume',
    label: 'AI resume customizer',
    title: '100% ATS-optimized, 0% effort',
    body: 'Re-tune your resume for every role: tailored keywords and clean formatting, automatically adapted to clear every ATS filter.',
    duration: 6300,
  },
  {
    id: 'auto-apply',
    label: 'AI auto-apply',
    title: '300+ jobs applied while you live your life',
    body: 'Set your criteria once. The agent applies to matching roles around the clock, with no forms and nothing to repeat.',
    duration: 6000,
  },
]

export default function Features() {
  const [active, setActive] = useState(0)
  const [started, setStarted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Start the auto-advance cycle once the section scrolls into view. The
  // progress bar drives feature switching (see handleProgressEnd); clicks jump.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const handleProgressEnd = () => setActive((p) => (p + 1) % FEATURES.length)

  const renderPreview = (f: Feature) => {
    if (f.lottie) {
      return <LottiePlayer autoplay loop src={f.lottie} className="mom-arsenal-lottie" />
    }
    if (f.id === 'agent') return <AgentPreview />
    if (f.id === 'resume') return <ResumePreview />
    if (f.id === 'auto-apply') return <AutoApplyPreview />
    return null
  }

  return (
    <section ref={sectionRef} className="mom-arsenal" id="features">
      <div className="mom-arsenal-pin">
        <div className="mom-wrap mom-arsenal-head">
          <span className="mom-lbl">The arsenal</span>
          <h2 className="mom-sec-h">Discover. Optimize. Apply.</h2>
        </div>

        <div className="mom-wrap mom-arsenal-body">
          {/* Left: feature list */}
          <div className="mom-arsenal-list">
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                type="button"
                className={`mom-arsenal-item${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <p className="mom-arsenal-item-label">{f.label}</p>
                <h3 className="mom-arsenal-item-title">{f.title}</h3>
                <div className="mom-arsenal-item-desc">
                  <div className="mom-arsenal-item-desc-inner">
                    <p>{f.body}</p>
                  </div>
                </div>
                <div className="mom-arsenal-progress">
                  {started && i === active && (
                    <div
                      key={`pb-${active}`}
                      className="mom-arsenal-progress-bar"
                      style={{ animationDuration: `${f.duration}ms` }}
                      onAnimationEnd={handleProgressEnd}
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: live preview stage */}
          <div className="mom-arsenal-stage">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className={`mom-arsenal-preview${i === active ? ' is-active' : ''}`}
                aria-hidden={i !== active}
              >
                {renderPreview(f)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
