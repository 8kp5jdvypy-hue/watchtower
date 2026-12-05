import { useEffect, useState } from 'react'
import { PerchLockup } from './PerchMark'

const LINKS = [
  { href: '/#reads', label: 'How it reads' },
  { href: '/#count', label: 'The count' },
  { href: '/#app', label: 'iPhone' },
  { href: '/record', label: 'Journal' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <p className="notice">
        <span className="notice-dot" aria-hidden="true" />
        <span>Perch is offline while we rebuild its data feed.<span className="notice-more"> Everything on this site comes from its journal.</span></span>
        <a className="link" href="/#waitlist">Get told when it reopens</a>
      </p>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="/" className="nav-brand" aria-label="Perch home">
          <PerchLockup size={24} />
        </a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a className="btn nav-cta" href="/#waitlist">Join the waitlist</a>
      </header>
    </>
  )
}
