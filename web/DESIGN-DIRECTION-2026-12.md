# perchmarkets.com, December 2026: "The Ledger"

## Why this rebuild
- The API server (api.perchmarkets.com) was shut down on Dec 3, 2026 (snapshot `perch-final-2026-12-03` kept). The old site fetched its status, record and session from that API, so it sat on "Connecting to the scanner…", "Loading the public record" and "Status unavailable", and its Get access / Sign in buttons led to a dashboard that no longer works.
- The look itself (near black, one cyan glow, giant centered two line hero, mono uppercase labels everywhere, outlined buttons, stacked text sections) is the default SaaS template.

## What the study said (Dec 5, 2026)
Webstacks builds clean modular sites for large SaaS brands (Calendly, Gong, Snowflake, ServiceTitan) but has no design awards; the craft bar came from fintech award winners: Moto Finance (Properly, SOTD + Developer, two color palette, one huge product object), Jeton (Bürocratik, SOTD + Developer, one hot accent, one signature scroll moment), Cleo (OddCommon, SOTD + Developer), and Linear (real product UI in HTML, hairlines, Inter with in between weights). Moves taken: one real product object as the hero; a two or three color system; mono for data only; hairlines over cards; one signature motion; trust through dated, checkable specifics.

## The direction
- **Hero object:** one real session from the journal (Wed Aug 5, 2026). All 197 bars Perch scored, placed by time (across) and score (up, log scale). The nine sent alerts are numbered cyan squares. The day replays in about seven seconds, then the visitor gets the threshold line to drag. Derived analytics only: no price bars or candles are drawn (display licensing, see work/perch-revival).
- **Palette:** ledger paper `#ece8df`, ink `#0e0f11`, night `#0c0d0f`, and signal cyan `#34e2ff` that only ever means "Perch said this out loud". Text in signal color on paper uses `#006b7e`.
- **Type:** Inter (variable, opsz) for all reading text and display at weight 540 with tight tracking; Fraunces italic for the few words that carry the voice; JetBrains Mono only for times, tickers and journal numbers.
- **Honesty:** the 30 minute continuation rate across the whole journal is 49.9% (10,000 of 20,024). The site says so plainly: Perch flags unusual moves, it does not call direction.
- **Waitlist:** `/api/waitlist` in `worker.js` stores one email per key in KV `WAITLIST`. Create the namespace and fill the id in wrangler.toml before the deploy that uses it; until then the form shows a write-to-us fallback.

## Data
`web/src/lib/archive.json` is a fixed export from `data/journal.db` (Jan 2 to Aug 10, 2026: 22,906 detections, 147 sessions, 17 stocks) by `web/scripts/export_archive.py`. Re-run it to feature a different day.
