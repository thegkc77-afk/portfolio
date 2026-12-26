import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { games } from '../data/games'

const shot = (name: string) => ({
  src: `/shots/${name}-1280.webp`,
  srcSet: `/shots/${name}-640.webp 640w, /shots/${name}-1280.webp 1280w`,
  sizes: '(max-width: 760px) 92vw, 600px',
  width: 1280,
  height: 800,
})

export function GamesPage() {
  const live = games.filter((g) => g.live).length

  return (
    <main className="games-page" id="main">
      <div className="wrap">
        <Link to="/" className="back">
          ← Home
        </Link>

        <div className="games-head">
          <div className="sec-label" style={{ justifyContent: 'center' }}>
            <span className="n">04</span> Play
          </div>
          <h1 className="games-title">Games</h1>
          <div className="rule" />
          <div className="games-meta">
            <b>
              {games.length} built · {live} live
            </b>{' '}
            · 2026
          </div>
        </div>

        <div className="cards games-cards">
          {games.map((g, i) => (
            <Reveal key={g.slug} delay={(i % 2) * 0.06}>
              <article className="card">
                <a
                  className="shot"
                  href={g.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Play ${g.name} in a new tab`}
                >
                  <span className="frame">
                    <img {...shot(g.shot)} alt={`${g.name} on a phone, splash screen and a run`} loading="lazy" />
                  </span>
                  <span className="chip">{g.category}</span>
                  <span className="open">
                    <span className="ar">↗</span>
                  </span>
                </a>
                <div className="body">
                  <div className="top">
                    <h3>
                      <a href={g.live} target="_blank" rel="noreferrer noopener">
                        {g.name}
                      </a>
                    </h3>
                    <div className="role">{g.role}</div>
                  </div>
                  <div className="stack-line">{g.stack}</div>
                  <p>{g.oneLine}</p>
                  <div className="links">
                    <a className="live" href={g.live} target="_blank" rel="noreferrer noopener">
                      Play ↗
                    </a>
                    {g.code && (
                      <>
                        <span className="sl">/</span>
                        <a href={g.code} target="_blank" rel="noreferrer noopener">
                          Code ↗
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="games-foot">
          <Link to="/" className="back">
            ← Back home
          </Link>
        </div>
      </div>
    </main>
  )
}
