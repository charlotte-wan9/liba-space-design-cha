'use client'

import { useEffect, useState } from 'react'

const NAV_LOGO_ICON = '/img/nav/logo_icon.png'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#results', label: 'Results' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`mom-nav${scrolled ? ' is-scrolled' : ''}`} id="nav">
      <a href="#hero" className="mom-brand" aria-label="JobNova home">
        <img src={NAV_LOGO_ICON} alt="" width={30} height={30} />
        <b>JobNova</b>
      </a>

      <div className="mom-nlinks">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </div>

      <div className="mom-nact">
        <a href="/jobs" className="mom-btn mom-btn-line">Log in</a>
        <a href="#" className="mom-btn mom-btn-lime">Start free</a>
      </div>

      <button
        className={`mom-hamburger${menuOpen ? ' is-open' : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>

      {menuOpen && (
        <div className="mom-mobile-menu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="mom-mobile-divider" />
          <a href="/jobs" className="mom-btn mom-btn-line" onClick={() => setMenuOpen(false)}>Log in</a>
          <a href="#" className="mom-btn mom-btn-lime" onClick={() => setMenuOpen(false)}>Start free</a>
        </div>
      )}
    </nav>
  )
}
