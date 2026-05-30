'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Sparkles } from 'lucide-react'

type Billing = 'monthly' | 'quarterly'

interface Tier {
  name: string
  desc: string
  price: Record<Billing, string>
  unit: Record<Billing, string>
  note: Record<Billing, string>
  popular?: boolean
  cta: { label: string; variant: 'ink' | 'lime' }
  features: string[]
}

const TIERS: Tier[] = [
  {
    name: 'Starter',
    desc: 'Test the engine, free forever.',
    price: { monthly: '$0', quarterly: '$0' },
    unit: { monthly: '', quarterly: '' },
    note: { monthly: 'No card required', quarterly: 'No card required' },
    cta: { label: 'Start free', variant: 'ink' },
    features: ['5 daily matches', 'Real-time job alerts', '1 resume check'],
  },
  {
    name: 'Pro',
    desc: 'The full auto-apply engine, unleashed.',
    price: { monthly: '$25.99', quarterly: '$15.99' },
    unit: { monthly: '/mo', quarterly: '/mo' },
    note: { monthly: 'Billed monthly', quarterly: 'Billed quarterly · $47.99' },
    popular: true,
    cta: { label: 'Start free', variant: 'lime' },
    features: [
      'Unlimited matches',
      '150 auto-applies / mo',
      '50 resume credits',
      'Priority alerts',
    ],
  },
  {
    name: 'Pro+',
    desc: 'Maximum reach for the all-in search.',
    price: { monthly: '$59.99', quarterly: '$29.99' },
    unit: { monthly: '/mo', quarterly: '/mo' },
    note: { monthly: 'Billed monthly', quarterly: 'Billed quarterly · $89.99' },
    cta: { label: 'Start free', variant: 'ink' },
    features: ['Everything in Pro', '300 auto-applies / mo', '150 resume credits'],
  },
]

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly')
  const monthlyRef = useRef<HTMLButtonElement>(null)
  const quarterlyRef = useRef<HTMLButtonElement>(null)
  const [thumb, setThumb] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const measure = () => {
      const el = billing === 'monthly' ? monthlyRef.current : quarterlyRef.current
      if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [billing])

  return (
    <section className="mom-section" id="pricing">
      <div className="mom-wrap">
        <div className="mom-light">
          <div className="mom-light-head scroll-fade">
            <span className="mom-lbl">Pricing</span>
            <h2 className="mom-sec-h">Plans that move as fast as you do</h2>
            <div className="mom-price-toggle" role="tablist" aria-label="Billing cycle">
              <span
                className="mom-toggle-thumb"
                aria-hidden
                style={{ transform: `translateX(${thumb.left}px)`, width: thumb.width }}
              />
              <button
                ref={monthlyRef}
                role="tab"
                aria-selected={billing === 'monthly'}
                className={billing === 'monthly' ? 'on' : ''}
                onClick={() => setBilling('monthly')}
              >
                Monthly
              </button>
              <button
                ref={quarterlyRef}
                role="tab"
                aria-selected={billing === 'quarterly'}
                className={billing === 'quarterly' ? 'on' : ''}
                onClick={() => setBilling('quarterly')}
              >
                Quarterly · save 38%
              </button>
            </div>
          </div>

          <div className="mom-price-grid">
            {TIERS.map((t) => (
              <div
                key={t.name}
                data-spotlight
              className={`mom-tier scroll-fade${t.popular ? ' mom-pop' : ''}`}
              >
                {t.popular && (
                  <div className="mom-pop-tag">
                    <Sparkles size={12} strokeWidth={2.4} /> Most popular
                  </div>
                )}
                <div className="mom-tier-name">{t.name}</div>
                <p className="mom-tier-desc">{t.desc}</p>
                <div className="mom-tier-price">
                  {t.price[billing]}
                  {t.unit[billing] && <small>{t.unit[billing]}</small>}
                </div>
                <p className="mom-tier-note">{t.note[billing]}</p>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>
                      <span className="mom-ck"><Check size={11} strokeWidth={3.2} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mom-btn mom-tier-btn ${
                    t.cta.variant === 'lime' ? 'mom-btn-lime' : 'mom-btn-ink'
                  }`}
                >
                  {t.cta.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
