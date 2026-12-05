const SCREENS = [
  { src: '/app/today.webp', alt: 'Perch iPhone app, Today tab: the research briefing with observations labeled closer look or context', label: 'Today' },
  { src: '/app/observation-detail.webp', alt: 'Perch iPhone app, observation detail: what happened, why it stands out, evidence and limitations', label: 'One observation' },
  { src: '/app/watchlist.webp', alt: 'Perch iPhone app, watchlist tab with per symbol notification settings', label: 'Watchlist' },
]

export default function TheApp() {
  return (
    <section className="sheet theapp" id="app" aria-labelledby="app-title">
      <div className="sheet-head">
        <p className="label"><b>04</b><span>The iPhone</span></p>
        <p className="label"><span>Build of Sep 15, 2026</span><span>built in demo session</span></p>
      </div>
      <div className="theapp-grid">
        <div className="theapp-copy">
          <h2 id="app-title" className="display theapp-title">Same journal, <span className="voice">in your pocket.</span></h2>
          <p className="lede">A short briefing each morning, one screen per observation with the evidence and its limits, and a watchlist you control. It goes to TestFlight first when Perch reopens.</p>
        </div>
        <ul className="theapp-screens">
          {SCREENS.map((s, i) => (
            <li key={s.src} style={{ '--i': i }}>
              <figure>
                <img src={s.src} alt={s.alt} width="700" height="1522" loading="lazy" decoding="async" />
                <figcaption className="label"><b>{String(i + 1).padStart(2, '0')}</b><span>{s.label}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
