// perchmarkets.com Worker. Static assets serve everything except
// /api/*, which run_worker_first routes here. The only endpoint is the
// waitlist: one email address per key in the WAITLIST KV namespace.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/waitlist') return env.ASSETS.fetch(request)
    if (request.method !== 'POST') return json({ error: 'method' }, 405)
    const origin = request.headers.get('origin')
    if (origin && new URL(origin).hostname !== url.hostname) return json({ error: 'origin' }, 403)
    let email = ''
    try {
      const body = await request.json()
      email = String(body?.email || '').trim().toLowerCase()
    } catch {
      return json({ error: 'body' }, 400)
    }
    if (!EMAIL.test(email)) return json({ error: 'email' }, 400)
    if (!env.WAITLIST) return json({ error: 'unavailable' }, 503)
    const key = `email:${email}`
    if (!(await env.WAITLIST.get(key))) {
      await env.WAITLIST.put(key, JSON.stringify({ at: new Date().toISOString(), country: request.cf?.country || null }))
    }
    return json({ ok: true })
  },
}
