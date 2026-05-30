'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: 'How does JobNova work?',
    a: 'Our AI matches your skills and goals to roles that are hard to find on mainstream boards, then delivers personalized recommendations daily, nearly all posted within the last 8 hours.',
  },
  {
    q: 'Which fields do you cover?',
    a: '30+ industries including tech, finance, consulting, design, and marketing, spanning product, engineering, operations and more. New categories are added regularly.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. All paid plans cancel anytime and stay active through the current billing period, with no additional charges.',
  },
  {
    q: 'How many matches will I get?',
    a: 'Free users get up to 5 curated matches daily. Pro and Pro+ unlock unlimited recommendations with priority delivery before listings go public.',
  },
  {
    q: 'How fast are the alerts?',
    a: 'Most users opt for real-time alerts. Fresh listings reach you within minutes of going live, often before they hit public job boards.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="mom-section" id="faq">
      <div className="mom-wrap">
        <div className="scroll-fade">
          <span className="mom-lbl">FAQ</span>
          <h2 className="mom-sec-h">Questions, answered</h2>
        </div>

        <div className="mom-faq-grid">
          {FAQS.map((f, i) => (
            // scroll-fade lives on a stable wrapper so the ScrollObserver's
            // `.is-visible` class survives the `is-open` re-render on click.
            <div key={f.q} className="scroll-fade">
              <div className={`mom-faq${open === i ? ' is-open' : ''}`}>
                <button
                  className="mom-faq-q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {f.q}
                  <span className="mom-faq-pl">+</span>
                </button>
                <div className="mom-faq-a">
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
