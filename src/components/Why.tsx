import CountUp from './CountUp'

type Stat = {
  to?: number
  suffix?: string
  glyph?: string
  label: string
}

const STATS: Stat[] = [
  { to: 90, suffix: '%', label: 'less time lost to manual searching' },
  { to: 3, suffix: 'x', label: 'higher visibility to recruiters' },
  { to: 5, suffix: 'm', label: 'response time on fresh listings' },
  { glyph: '∞', label: 'insider-only opportunities unlocked' },
]

export default function Why() {
  return (
    <section className="mom-section" id="results">
      <div className="mom-wrap">
        <div className="scroll-fade">
          <span className="mom-lbl">The numbers</span>
          <h2 className="mom-sec-h">Momentum you can measure</h2>
        </div>

        <div className="mom-bigstats scroll-fade">
          {STATS.map((s) => (
            <div className="mom-bs" key={s.label}>
              <b>
                {s.glyph ? (
                  s.glyph
                ) : (
                  <CountUp to={s.to!} suffix={s.suffix} placeholder="0" />
                )}
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
