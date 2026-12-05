import Nav from './components/Nav'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import { CONTINUED, DAY, GRADED, STATS, TIER_WORDS, fmt } from './lib/archive'
import './Site.css'
import './RecordApp.css'

const TIER_SHORT = { alert: 'Sent', high: 'Held', medium: 'Look', log: 'Quiet' }

function outcome(d) {
  if (d.ret == null) return <span className="rec-muted">after close</span>
  const pct = `${d.ret >= 0 ? '+' : '−'}${Math.abs(d.ret).toFixed(2)}%`
  return <>{pct} <span className="rec-muted">{d.held ? 'kept going' : 'turned back'}</span></>
}

export default function RecordApp() {
  const rows = DAY.slice().sort((a, b) => a.m - b.m || b.score - a.score)
  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main" className="rec">
        <header className="rec-head">
          <p className="label"><b>Journal</b><span>Wed, Aug 5, 2026</span><span>{DAY.length} rows</span></p>
          <h1 className="display rec-title">Every bar Perch scored that day, <span className="voice">nothing removed.</span></h1>
          <p className="lede">
            Straight from the journal. Nine rows were sent as alerts, two loud ones were held back by the daily alert
            budget, and the rest were written down and kept quiet. Each outcome is the price thirty minutes later,
            measured the same way for every row.
          </p>
        </header>

        <section className="rec-sum" aria-label="Whole journal">
          <div><span className="mono">{fmt(STATS.detections)}</span><p>entries, Jan 2 to Aug 10, 2026</p></div>
          <div><span className="mono">{STATS.sessions}</span><p>sessions</p></div>
          <div><span className="mono">{STATS.symbols}</span><p>stocks watched</p></div>
          <div><span className="mono">{((CONTINUED / GRADED) * 100).toFixed(1)}%</span><p>of {fmt(GRADED)} checked moves kept going</p></div>
        </section>

        <div className="rec-scroll">
          <table className="rec-table">
            <caption className="sr-only">All {DAY.length} journal rows for August 5, 2026</caption>
            <thead>
              <tr><th scope="col">ET</th><th scope="col">Stock</th><th scope="col">Tier</th><th scope="col">What Perch wrote</th><th scope="col">Score</th><th scope="col">30 min later</th></tr>
            </thead>
            <tbody>
              {rows.map((d, i) => (
                <tr key={i} className={`rec-${d.tier}`}>
                  <td className="mono">{d.t}</td>
                  <th scope="row">{d.sym}</th>
                  <td><span className={`rec-tier rec-tier-${d.tier}`} title={TIER_WORDS[d.tier]}>{TIER_SHORT[d.tier]}</span></td>
                  <td className="mono rec-h">{d.h.replace(/x ATR/, '× ATR')}{d.nh > 1 ? <span className="rec-muted"> +{d.nh - 1} more</span> : null}</td>
                  <td className="mono">{d.score.toFixed(2)}</td>
                  <td className="mono">{outcome(d)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rec-fine">
          Perch&rsquo;s live record went offline with its server on Dec 3, 2026. This page is a fixed export of its journal
          and will not change until Perch reopens. Research only; nothing here is a recommendation to buy or sell.
        </p>
      </main>
      <Footer />
    </ErrorBoundary>
  )
}
