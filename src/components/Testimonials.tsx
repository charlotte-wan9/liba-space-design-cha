const QUOTES = [
  {
    initials: 'LT',
    headline: 'Dream internship, fast.',
    quote:
      'Real-time alerts meant I applied the second roles went live. Landed a remote internship at Zoom I would have completely missed otherwise.',
    name: 'Liam Thompson',
    role: 'SWE INTERN · ZOOM',
  },
  {
    initials: 'EC',
    headline: 'Precision that saves time.',
    quote:
      'The match percentages were spot-on. Within two weeks I was interviewing for roles that fit my design background perfectly.',
    name: 'Emily Carter',
    role: 'UI/UX DESIGNER · CANVA',
  },
  {
    initials: 'SM',
    headline: 'Most efficient hunt ever.',
    quote:
      'One place, updated in real time, applying for me. I secured my role at Microsoft in under a month, with almost no effort from me.',
    name: 'Sofia Martinez',
    role: 'SWE · MICROSOFT',
  },
]

export default function Testimonials() {
  return (
    <section className="mom-section" id="testimonials">
      <div className="mom-wrap">
        <div className="scroll-fade">
          <span className="mom-lbl">Field reports</span>
          <h2 className="mom-sec-h">They stopped searching. They landed.</h2>
        </div>

        <div className="mom-quotes">
          {QUOTES.map((q) => (
            <figure className="mom-quote scroll-fade" data-spotlight key={q.name}>
              <div className="mom-stars">★★★★★</div>
              <p className="mom-quote-hl">{q.headline}</p>
              <blockquote>{q.quote}</blockquote>
              <figcaption className="mom-who">
                <span className="mom-av">{q.initials}</span>
                <span>
                  <b>{q.name}</b>
                  <span className="mom-who-role">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
