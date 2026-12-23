import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="notfound" id="main">
      <div className="sec-label">
        <span className="n">404</span> Not found
      </div>
      <h1>Nothing here.</h1>
      <p style={{ color: 'var(--muted)', marginTop: 16 }}>The page you asked for does not exist. The work does.</p>
      <Link to="/" className="cta" style={{ marginTop: 28 }}>
        Back home
      </Link>
    </main>
  )
}
