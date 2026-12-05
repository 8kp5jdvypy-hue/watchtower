// Everything the site shows comes from Perch's own journal, exported once
// from data/journal.db (Jan 2 to Aug 10, 2026) by the script described in
// DESIGN-DIRECTION-2026-12.md. Nothing here is illustrative and nothing is
// fetched: the API server was shut down on Dec 3, 2026, so the site stands
// on the archive alone.
import archive from './archive.json'

export const STATS = archive.stats
export const DAY = archive.day

// Session window drawn by the field (ET minutes of day). 16:00 is the last
// bar; a little room past it keeps the closing column off the edge.
export const X0 = 9 * 60 + 30
export const X1 = 16 * 60 + 12
export const Y0 = 0.45
export const Y1 = 18

const L0 = Math.log(Y0)
const L1 = Math.log(Y1)
export const xPct = (m) => ((m - X0) / (X1 - X0)) * 100
export const yPct = (s) => 100 - ((Math.log(Math.min(Math.max(s, Y0), Y1)) - L0) / (L1 - L0)) * 100
export const scoreAt = (pct) => Math.exp(L0 + ((100 - pct) / 100) * (L1 - L0))

export const ALERTS = DAY.filter((d) => d.tier === 'alert')
export const LOWEST_ALERT = Math.min(...ALERTS.map((d) => d.score))

export const TIER_WORDS = {
  alert: 'Sent as an alert',
  high: 'Loud, held back by the daily alert budget',
  medium: 'Worth a look, journaled',
  log: 'Journaled quietly',
}

export function outcomeWords(d) {
  if (d.ret == null) return 'Market closed before the 30 minute check.'
  const pct = `${d.ret >= 0 ? '+' : '−'}${Math.abs(d.ret).toFixed(2)}%`
  return `${pct} thirty minutes later. ${d.held ? 'It kept going.' : 'It turned back.'}`
}

/** "GOOGL bar range 13.23 is 15.0x ATR(14)=0.88" in Perch's own words. */
export function parseRange(h) {
  const m = /^(\S+) bar range ([\d.]+) is ([\d.]+)x ATR\(14\)=([\d.]+)$/.exec(h || '')
  return m ? { symbol: m[1], range: m[2], multiple: m[3], atr: m[4] } : null
}

export const fmt = (n) => n.toLocaleString('en-US')

const graded = Object.values(STATS.by_tier)
export const GRADED = graded.reduce((a, t) => a + t.n, 0)
export const CONTINUED = graded.reduce((a, t) => a + t.continued, 0)
