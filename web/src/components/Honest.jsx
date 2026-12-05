import { CONTINUED, GRADED, STATS, fmt } from '../lib/archive'

const ROWS = [
  ['log', 'Journaled quietly'],
  ['medium', 'Worth a look'],
  ['high', 'Loud'],
]

export default function Honest() {
  const rate = ((CONTINUED / GRADED) * 100).toFixed(1)
  return (
    <section className="sheet night honest" id="count" aria-labelledby="count-title">
      <div className="sheet-head">
        <p className="label"><b>02</b><span>The count</span></p>
        <p className="label"><span>{fmt(STATS.detections)} entries</span><span>{STATS.sessions} sessions</span><span>Jan 2 to Aug 10, 2026</span></p>
      </div>
      <div className="honest-grid">
        <p className="honest-big display num" aria-hidden="true">{rate}<span>%</span></p>
        <div className="honest-copy">
          <h2 id="count-title" className="honest-title">Half kept going. Half turned back.</h2>
          <p className="lede">
            Of {fmt(GRADED)} moves Perch scored and checked half an hour later, {fmt(CONTINUED)} kept going in the same
            direction. So Perch never tells you which way. Nobody honestly can from one bar. It tells you that something
            unusual just happened, how unusual, and why, within a minute of the bar closing.
          </p>
          <p className="honest-dare">Any scanner that won&rsquo;t show you this number is showing you a highlight reel.</p>
        </div>
      </div>
      <table className="honest-table">
        <caption className="sr-only">Moves checked thirty minutes later, by how loud Perch scored them</caption>
        <thead><tr><th scope="col">Tier</th><th scope="col">Checked</th><th scope="col">Kept going</th><th scope="col">Rate</th></tr></thead>
        <tbody>
          {ROWS.map(([k, name]) => {
            const t = STATS.by_tier[k]
            return (
              <tr key={k}>
                <th scope="row">{name}</th>
                <td className="mono">{fmt(t.n)}</td>
                <td className="mono">{fmt(t.continued)}</td>
                <td className="mono"><span className="honest-bar" style={{ '--w': `${t.rate}%` }} aria-hidden="true"><i /></span>{t.rate}%</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
