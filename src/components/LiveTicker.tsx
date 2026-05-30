const FEED = [
  { role: 'Product Design Intern', company: 'Figma', ago: '2 min ago' },
  { role: 'SWE, New Grad', company: 'Stripe', ago: '4 min ago' },
  { role: 'Data Analyst', company: 'Zoom', ago: '6 min ago' },
  { role: 'Marketing Intern', company: 'Canva', ago: '7 min ago' },
  { role: 'PM Intern', company: 'Microsoft', ago: '9 min ago' },
  { role: 'UX Researcher', company: 'Google', ago: '11 min ago' },
  { role: 'Frontend Engineer', company: 'Linear', ago: '13 min ago' },
  { role: 'Growth Analyst', company: 'Notion', ago: '15 min ago' },
]

/**
 * Infinite live-job ticker. The list is duplicated so the marquee can loop
 * seamlessly (track translates -50% then snaps back).
 */
export default function LiveTicker() {
  return (
    <div className="mom-ticker" aria-label="Live job postings">
      <div className="mom-ticker-track">
        {[...FEED, ...FEED].map((item, i) => (
          <span className="mom-tick" key={i} aria-hidden={i >= FEED.length}>
            <span className="mom-tick-live">● LIVE</span>
            <b>{item.role}</b>
            <span className="mom-tick-at">@ {item.company}</span>
            <span className="mom-tick-sep">/</span>
            <span className="mom-tick-ago">{item.ago}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
