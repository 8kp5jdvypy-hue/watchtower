import { useInViewOnce } from '../hooks/useInViewOnce'
import { DAY, STATS, parseRange } from '../lib/archive'

// The biggest alert of the day, taken apart. Picked by score, not by
// outcome, so this is the one Perch itself was loudest about.
const PICK = DAY.filter((d) => d.tier === 'alert').sort((a, b) => b.score - a.score)[0]
const P = parseRange(PICK.h)
const MOVE = Math.abs(PICK.ret).toFixed(2)
const NEXT = PICK.held
  ? `${P.symbol} ${PICK.ret < 0 ? 'fell' : 'rose'} another ${MOVE}% in the next thirty minutes.`
  : `${P.symbol} turned and ${PICK.ret < 0 ? 'fell' : 'rose'} ${MOVE}% in the next thirty minutes.`

export default function Sentence() {
  const [ref, inView] = useInViewOnce(0.35)
  return (
    <section className="sheet sentence" id="reads" aria-labelledby="reads-title">
      <div className="sheet-head">
        <p className="label"><b>01</b><span>How it reads</span></p>
        <p className="label"><span>Alert 2 of 9</span><span>sent 12:05:00 ET</span></p>
      </div>
      <h2 id="reads-title" className="display sentence-title">
        One bar. Its own history. <span className="voice">A sentence.</span>
      </h2>
      <div ref={ref} className={`sentence-fig ${inView ? 'is-in' : ''}`}>
        <p className="sentence-line mono" aria-label={PICK.h}>
          <span className="tok" data-n="1">{P.symbol}</span>{' '}
          <span className="tok-plain">bar range</span>{' '}
          <span className="tok" data-n="2">{P.range}</span>{' '}
          <span className="tok-plain">is</span>{' '}
          <span className="tok" data-n="3">{P.multiple}×</span>{' '}
          <span className="tok-plain">ATR(14)={P.atr}</span>
        </p>
        <ol className="sentence-notes">
          <li><span className="mono">1</span><p><b>The name.</b> One of the {STATS.symbols} stocks Perch watches. It does not roam the market looking for excitement.</p></li>
          <li><span className="mono">2</span><p><b>How far one bar traveled.</b> High minus low of a single closed five minute bar: ${P.range}.</p></li>
          <li><span className="mono">3</span><p><b>Against its own normal.</b> {P.multiple} times {P.symbol}&rsquo;s 14 day average true range of ${P.atr}. Every threshold in Perch is a multiple like this, never a flat percentage.</p></li>
        </ol>
        <p className="sentence-next">
          <span className="label"><b>What happened next</b></span>
          <span className="sentence-next-text">{NEXT}</span>
          <span className="sentence-next-fine">Measured by the journal thirty minutes after the alert, the same way for every row. Plenty go the other way. <a className="link" href="#count">Here is the whole count.</a></span>
        </p>
      </div>
    </section>
  )
}
