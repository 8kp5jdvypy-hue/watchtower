import Nav from './components/Nav'
import Hero from './components/Hero'
import Sentence from './components/Sentence'
import Honest from './components/Honest'
import Boundary from './components/Boundary'
import TheApp from './components/TheApp'
import Waitlist from './components/Waitlist'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import './Site.css'

/*
 * perchmarkets.com, "The Ledger" (DESIGN-DIRECTION-2026-12.md).
 * Perch's server was shut down on Dec 3, 2026, so the page stands on
 * the journal archive alone: one real session as the hero, one real
 * alert taken apart, the honest count, and a waitlist for the reopening.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Sentence />
        <Honest />
        <Boundary />
        <TheApp />
        <Waitlist />
      </main>
      <Footer />
    </ErrorBoundary>
  )
}
