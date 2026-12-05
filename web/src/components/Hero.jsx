import { useCallback, useRef } from 'react'
import Field from './Field'
import { ALERTS, DAY } from '../lib/archive'

export default function Hero() {
  const seenRef = useRef(null)
  const sentRef = useRef(null)
  // The replay reports running counts many times a second; write them
  // straight to the DOM so the field doesn't re-render every frame.
  const onCounts = useCallback((seen, sent) => {
    if (seenRef.current) seenRef.current.textContent = seen
    if (sentRef.current) sentRef.current.textContent = sent
  }, [])
  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <p className="label"><b>Session replay</b><span>Wed, Aug 5, 2026</span><span>09:30 to 16:00 ET</span><span>17 stocks</span></p>
        <dl className="hero-count" aria-label="Running count">
          <div><dt>Noticed</dt><dd ref={seenRef} className="num">{DAY.length}</dd></div>
          <div className="is-sent"><dt>Said out loud</dt><dd ref={sentRef} className="num">{ALERTS.length}</dd></div>
        </dl>
      </div>
      <h1 className="display hero-title">
        Perch noticed 197 moves.<br />
        It spoke up <span className="voice">nine times.</span>
      </h1>
      <Field onCounts={onCounts} />
      <div className="hero-bottom">
        <p className="lede">
          Perch watches a fixed list of US stocks, five minutes at a time. It writes down every move that breaks
          from that stock&rsquo;s own history and only speaks when the evidence is loud, in one sentence you can check.
          It never trades.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#waitlist">Join the waitlist <span className="btn-arrow" aria-hidden="true">→</span></a>
          <a className="link" href="#reads">Read one alert</a>
        </div>
      </div>
    </section>
  )
}
