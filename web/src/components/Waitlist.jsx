import { useState } from 'react'

// Posts to the site's own Worker (worker.js, KV binding WAITLIST). One
// email address, stored once; nothing else is collected.
export default function Waitlist() {
  const [state, setState] = useState('idle')
  const onSubmit = async (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')?.toString().trim()
    if (!email) return
    setState('sending')
    try {
      const res = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }
  return (
    <section className="waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <p className="label"><b>05</b><span>Waitlist</span></p>
      <h2 id="waitlist-title" className="display waitlist-title">Be there when <span className="voice">it reopens.</span></h2>
      {state === 'done' ? (
        <p className="waitlist-done" role="status">You&rsquo;re on the list. One email when Perch is back, and that&rsquo;s it.</p>
      ) : (
        <form className="waitlist-form" onSubmit={onSubmit}>
          <label htmlFor="wl-email" className="sr-only">Email address</label>
          <input id="wl-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" disabled={state === 'sending'} />
          <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Adding you' : 'Join'} <span className="btn-arrow" aria-hidden="true">→</span></button>
        </form>
      )}
      <p className="waitlist-fine" role={state === 'error' ? 'alert' : undefined}>
        {state === 'error'
          ? <>That didn&rsquo;t go through. Write to hello@perchmarkets.com and we&rsquo;ll add you by hand.</>
          : 'One email when Perch is back. No newsletter, no card, no password.'}
      </p>
    </section>
  )
}
