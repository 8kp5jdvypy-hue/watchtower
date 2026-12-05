export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <nav className="footer-links" aria-label="Footer">
          <a href="/record">Journal</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <span>hello@perchmarkets.com</span>
        </nav>
        <p className="footer-fine">
          Research only. Nothing here is a recommendation to buy or sell any security. Perch never places orders and has
          no brokerage access. Archive figures come from Perch&rsquo;s own journal, built on Alpaca IEX five minute bars.
        </p>
      </div>
      <p className="footer-word" aria-hidden="true">
        <span>Perch</span><i />
      </p>
    </footer>
  )
}
