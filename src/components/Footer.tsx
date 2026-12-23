export function Footer() {
  return (
    <footer className="footer-band">
      <div className="wrap">
        <div className="top">
          <div>© 2026 · Gautam Kumar</div>
          <div className="r">
            <span>Patna, India</span>
            <span>Built with React &amp; Node</span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Back to top ↑
            </a>
          </div>
        </div>
        <div className="footer-name">Gautam Kumar</div>
        <div className="bot">
          <div>
            <a href="mailto:gautam.quad@medhaviskillsuniversity.in">gautam.quad@medhaviskillsuniversity.in</a>
          </div>
          <div>
            <a href="https://github.com/thegkc77-afk" target="_blank" rel="noreferrer noopener">
              github.com/thegkc77-afk
            </a>{' '}
            ·{' '}
            <a href="https://www.linkedin.com/in/gautamkumarcharan" target="_blank" rel="noreferrer noopener">
              linkedin.com/in/gautamkumarcharan
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
