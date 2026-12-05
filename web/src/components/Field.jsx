import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ALERTS, DAY, LOWEST_ALERT, TIER_WORDS, X0, X1, outcomeWords, scoreAt, xPct, yPct } from '../lib/archive'
import './Field.css'

/*
 * The hero object: one real session from Perch's journal (Aug 5, 2026),
 * every bar it scored drawn where it happened. Across is the clock,
 * up is how unusual the move was. The nine it sent are the cyan
 * squares. The replay draws the day at about a minute per 18 ms, then
 * hands the visitor the threshold line to drag.
 */
const REPLAY_MS = 7200
const HOURS = [10, 11, 12, 13, 14, 15, 16]
const LEVELS = [0.5, 1, 2, 4, 8, 16]

function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) }

// Positions are computed once; coincident alerts (five at 16:00) are
// fanned out sideways so each square stays readable.
function layout() {
  const byMinute = new Map()
  ALERTS.forEach((a) => { byMinute.set(a.m, (byMinute.get(a.m) || 0) + 1) })
  const seen = new Map()
  let alertNo = 0
  return DAY.map((d, i) => {
    const x = xPct(d.m)
    let no = null
    let fan = 0
    if (d.tier === 'alert') {
      const n = byMinute.get(d.m)
      const k = seen.get(d.m) || 0
      seen.set(d.m, k + 1)
      fan = k - (n - 1)
      no = ++alertNo
    }
    const delay = ((d.m - X0) / (X1 - X0)) * REPLAY_MS + (hash(d.sym + i) % 160)
    return { ...d, i, x, y: yPct(d.score), no, fan, delay }
  })
}

const fmtClock = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(Math.floor(min % 60)).padStart(2, '0')}`

export default function Field({ onCounts }) {
  const dots = useMemo(layout, [])
  const alerts = useMemo(() => dots.filter((d) => d.no), [dots])
  const [phase, setPhase] = useState('idle')
  const [th, setTh] = useState(LOWEST_ALERT - 0.02)
  const [hover, setHover] = useState(null)
  const [dragging, setDragging] = useState(false)
  const boxRef = useRef(null)
  const cursorRef = useRef(null)
  const clockRef = useRef(null)

  const above = useMemo(() => dots.filter((d) => d.score >= th).length, [dots, th])
  const sentAbove = useMemo(() => alerts.filter((d) => d.score >= th).length, [alerts, th])

  // Replay: CSS animates the marks; one rAF loop moves the clock and
  // reports the running counts to the headline counters.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setPhase('done'); return undefined }
    let raf = 0
    let t0 = 0
    const delays = dots.map((d) => d.delay).sort((a, b) => a - b)
    const alertDelays = alerts.map((d) => d.delay).sort((a, b) => a - b)
    const count = (arr, t) => { let n = 0; while (n < arr.length && arr[n] <= t) n++; return n }
    const tick = (now) => {
      if (!t0) t0 = now
      const t = now - t0
      const p = Math.min(1, t / REPLAY_MS)
      if (cursorRef.current) cursorRef.current.style.left = `${xPct(X0 + p * (16 * 60 - X0))}%`
      if (clockRef.current) clockRef.current.textContent = fmtClock(X0 + p * (16 * 60 - X0))
      onCounts?.(count(delays, t), count(alertDelays, t))
      if (t < REPLAY_MS + 900) raf = requestAnimationFrame(tick)
      else { setPhase('done'); onCounts?.(dots.length, alerts.length) }
    }
    const start = setTimeout(() => { setPhase('play'); onCounts?.(0, 0); raf = requestAnimationFrame(tick) }, 650)
    return () => { clearTimeout(start); cancelAnimationFrame(raf) }
  }, [dots, alerts, onCounts])

  const pctFromEvent = (e) => {
    const r = boxRef.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, r }
  }

  const nearest = useCallback((e) => {
    const { x, y, r } = pctFromEvent(e)
    let best = null
    let bd = 26 * 26
    for (const d of dots) {
      const dx = ((d.x - x) / 100) * r.width + d.fan * 19
      const dy = ((d.y - y) / 100) * r.height
      const dist = dx * dx + dy * dy
      if (dist < bd) { bd = dist; best = d.i }
    }
    return best
  }, [dots])

  const setThFromEvent = (e) => {
    const { y } = pctFromEvent(e)
    setTh(Math.min(16, Math.max(0.5, scoreAt(Math.min(100, Math.max(0, y))))))
  }

  const onPointerMove = (e) => {
    if (dragging) { setThFromEvent(e); return }
    if (e.pointerType === 'mouse') setHover(nearest(e))
  }
  const onFieldDown = (e) => {
    if (e.pointerType !== 'mouse') setHover(nearest(e))
  }
  const onHandleDown = (e) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setDragging(true)
    setHover(null)
  }
  const onHandleUp = () => setDragging(false)
  const onHandleKey = (e) => {
    const step = e.shiftKey ? 1.25 : 1.06
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); setTh((v) => Math.min(16, v * step)) }
    if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); setTh((v) => Math.max(0.5, v / step)) }
    if (e.key === 'Home') { e.preventDefault(); setTh(LOWEST_ALERT - 0.02) }
  }

  const tip = hover != null ? dots[hover] : null
  const thY = yPct(th)

  return (
    <figure className="field-wrap">
      <div
        className={`field is-${phase} ${dragging ? 'is-dragging' : ''}`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => !dragging && setHover(null)}
        onPointerDown={onFieldDown}
      >
      <div ref={boxRef} className="field-plot">
        <div className="field-grid" aria-hidden="true">
          <span className="field-session" style={{ left: 0, width: `${xPct(16 * 60)}%` }} />
          {HOURS.map((h) => (
            <span key={h} className={`field-vline ${h === 16 ? 'is-last' : ''}`} style={{ left: `${xPct(h * 60)}%` }}>
              <span className="field-vlabel mono">{h}:00</span>
            </span>
          ))}
          {LEVELS.map((l) => (
            <span key={l} className="field-hline" style={{ top: `${yPct(l)}%` }}>
              <span className="field-hlabel mono">{l}×</span>
            </span>
          ))}
        </div>

        <div className="field-dots" aria-hidden="true">
          {dots.map((d) => (
            <span
              key={d.i}
              className={`fd fd-${d.tier} ${d.score < th ? 'is-under' : ''} ${hover === d.i ? 'is-hover' : ''}`}
              style={{ left: `${d.x}%`, top: `${d.y}%`, '--d': Math.round(d.delay), '--fan': d.fan }}
            >
              {d.no ? <span className="fd-no">{d.no}</span> : null}
            </span>
          ))}
        </div>

        <div ref={cursorRef} className="field-cursor" aria-hidden="true">
          <span ref={clockRef} className="field-clock mono">09:30</span>
        </div>

        <div className="field-th" style={{ top: `${thY}%` }}>
          <span className="field-th-line" aria-hidden="true" />
          <button
            type="button"
            className="field-th-handle mono"
            role="slider"
            aria-label="Alert threshold. Drag or use arrow keys."
            aria-valuemin={0.5}
            aria-valuemax={16}
            aria-valuenow={Number(th.toFixed(2))}
            aria-valuetext={`${th.toFixed(1)} times usual. ${above} of ${dots.length} bars clear it.`}
            onPointerDown={onHandleDown}
            onPointerUp={onHandleUp}
            onPointerCancel={onHandleUp}
            onKeyDown={onHandleKey}
          >
            <span className="field-th-grip" aria-hidden="true">↕</span>
            <span>{th.toFixed(1)}×</span>
            <span className="field-th-count">{above} of {dots.length}</span>
          </button>
        </div>

        {tip ? (
          <div
            className={`field-tip ${tip.x > 58 ? 'is-left' : ''} ${tip.y < 28 ? 'is-below' : ''}`}
            style={{ left: `calc(${tip.x}% + ${tip.fan * 19}px)`, top: `${tip.y}%` }}
            role="status"
          >
            <span className="field-tip-meta mono">{tip.t} ET · {tip.sym}{tip.no ? ` · alert ${tip.no}` : ''}</span>
            <span className="field-tip-text">{tip.h.replace(/x ATR/, '× ATR')}</span>
            <span className={`field-tip-tier tier-${tip.tier}`}>{TIER_WORDS[tip.tier]}</span>
            <span className="field-tip-out">{outcomeWords(tip)}</span>
          </div>
        ) : null}
      </div>
      </div>

      <figcaption className="field-foot">
        <p className="field-read">
          {sentAbove === alerts.length && above > alerts.length
            ? <>The line sits where Perch drew it that day. <b>{above}</b> bars cleared it; Perch sent <b>{alerts.length}</b> and held two back under its daily alert budget. The other {dots.length - above} were written down and kept quiet.</>
            : <><b>{above}</b> of {dots.length} bars clear the line here. Perch actually sent <b>{alerts.length}</b>.{' '}{above > 40 ? 'Set it this low and the phone never stops.' : above < alerts.length ? 'Set it this high and you hear about almost nothing.' : 'Everything under the line was still written down.'}</>}
        </p>
        <ol className="field-tape" aria-label="The nine alerts Perch sent on August 5, 2026">
          {alerts.map((a) => (
            <li key={a.i}>
              <button type="button" onMouseEnter={() => setHover(a.i)} onFocus={() => setHover(a.i)} onBlur={() => setHover(null)} onMouseLeave={() => setHover(null)}>
                <span className="tape-no mono">{a.no}</span>
                <span className="mono">{a.t}</span>
                <b>{a.sym}</b>
              </button>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}
