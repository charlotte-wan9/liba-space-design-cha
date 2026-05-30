const NAV_LOGO_ICON = '/img/nav/logo_icon.png'

const SOCIAL = [
  { href: '#', src: '/img/footer/social/twitter.svg', alt: 'Twitter' },
  { href: '#', src: '/img/footer/social/linkedin.svg', alt: 'LinkedIn' },
  { href: '#', src: '/img/footer/social/instagram.svg', alt: 'Instagram' },
]

const COLS = [
  {
    title: 'Product',
    links: [
      { href: '#features', label: 'Features' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#results', label: 'Results' },
      { href: '#', label: 'Affiliate · 30%' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#', label: 'About' },
      { href: '#', label: 'Careers' },
      { href: '#', label: 'Blog' },
      { href: '#', label: 'Contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '#faq', label: 'FAQ' },
      { href: '#', label: 'Help center' },
      { href: '#', label: 'Privacy' },
      { href: '#', label: 'Terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mom-footer">
      <div className="mom-wrap">
        <div className="mom-foot-top">
          <div className="mom-foot-brand">
            <a href="#hero" className="mom-brand">
              <img src={NAV_LOGO_ICON} alt="" width={30} height={30} />
              <b>JobNova</b>
            </a>
            <p>AI-powered career intelligence. Move faster than the job market.</p>
          </div>

          <div className="mom-foot-cols">
            {COLS.map((col) => (
              <nav className="mom-foot-col" key={col.title}>
                <h4>{col.title}</h4>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href}>{l.label}</a>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="mom-foot-bot">
          <p className="mono">© 2026 JOBNOVA // ALL RIGHTS RESERVED</p>
          <div className="mom-foot-social">
            {SOCIAL.map((s) => (
              <a key={s.alt} href={s.href} aria-label={s.alt}>
                <img src={s.src} alt="" width={17} height={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
