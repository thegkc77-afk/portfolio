import { Link } from 'react-router-dom'
import { clientWork, projects } from '../data/projects'
import { usePrefs } from '../lib/prefs'
import { Reveal } from './Reveal'

const shot = (name: string) => ({
  src: `/shots/${name}-1280.webp`,
  srcSet: `/shots/${name}-640.webp 640w, /shots/${name}-1280.webp 1280w`,
  sizes: '(max-width: 760px) 92vw, 600px',
  width: 1280,
  height: 800,
})

export function Work() {
  const { lite } = usePrefs()
  const feature = projects.find((p) => p.featured)!
  const rest = projects.filter((p) => !p.featured)

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work-head">
          <div className="sec-label" style={{ justifyContent: 'center' }}>
            <span className="n">02</span> Selected work
          </div>
          <h2 className="work-title">Projects</h2>
          <div className="rule" />
          <div className="work-meta">
            <b>6 built</b> · 4 live · 2025–2026
          </div>
        </div>

        <Reveal>
          <article className="feature">
            <div className="fshot">
              <Link to={`/work/${feature.slug}`} viewTransition={!lite} aria-label={`${feature.name}, case study`}>
                <img
                  {...shot(feature.shot!)}
                  alt={`${feature.name} home page`}
                  style={{ viewTransitionName: `shot-${feature.slug}` }}
                  fetchPriority="high"
                />
              </Link>
              <span className="chip">Featured · {feature.category}</span>
            </div>
            <div className="fbody">
              <div className="tag">{feature.role}</div>
              <h2>
                <Link to={`/work/${feature.slug}`} viewTransition={!lite}>
                  {feature.name}
                </Link>
              </h2>
              <p>{feature.oneLine}</p>
              <dl className="fmeta">
                <div>
                  <dt>Role</dt>
                  <dd>Solo, end to end</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{feature.stack}</dd>
                </div>
                <div>
                  <dt>Hard part</dt>
                  <dd>2dsphere distance queries, JWT with role checks, atomic offer acceptance</dd>
                </div>
              </dl>
              <div className="links">
                <a className="live" href={feature.live} target="_blank" rel="noreferrer noopener">
                  Live demo ↗
                </a>
                <span className="sl">/</span>
                <a href={feature.code} target="_blank" rel="noreferrer noopener">
                  Code ↗
                </a>
                <span className="sl">/</span>
                <Link to={`/work/${feature.slug}`} viewTransition={!lite}>
                  Case study →
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="cards">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06}>
              <article className="card">
                <Link to={`/work/${p.slug}`} viewTransition={!lite} className="shot" aria-label={`${p.name}, case study`}>
                  {p.shot ? (
                    <span className="frame">
                      <img
                        {...shot(p.shot)}
                        alt={`${p.name} home page`}
                        loading="lazy"
                        style={{ viewTransitionName: `shot-${p.slug}` }}
                      />
                    </span>
                  ) : (
                    <span className="tpanel">
                      <span className="chip">In beta</span>
                      <span>
                        <span className="wordmark">VibeMatch</span>
                        <span className="sub">React Native · Expo</span>
                      </span>
                      <span className="phone" aria-hidden="true" />
                    </span>
                  )}
                  {p.shot && <span className="chip">{p.category}</span>}
                  <span className="open">
                    <span className="ar">↗</span>
                  </span>
                </Link>
                <div className="body">
                  <div className="top">
                    <h3>
                      <Link to={`/work/${p.slug}`} viewTransition={!lite}>
                        {p.name}
                      </Link>
                    </h3>
                    <div className="role">{p.role}</div>
                  </div>
                  <div className="stack-line">{p.stack}</div>
                  <p>{p.oneLine}</p>
                  <div className="links">
                    {p.live && (
                      <>
                        <a className="live" href={p.live} target="_blank" rel="noreferrer noopener">
                          Live demo ↗
                        </a>
                        <span className="sl">/</span>
                      </>
                    )}
                    <a href={p.code} target="_blank" rel="noreferrer noopener">
                      Code ↗
                    </a>
                    <span className="sl">/</span>
                    <Link to={`/work/${p.slug}`} viewTransition={!lite}>
                      Case study →
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.06}>
          <div className="client">
            <div className="l">
              <div className="tag">Client work</div>
              <h3>{clientWork.name}</h3>
              <p>{clientWork.line}</p>
            </div>
            <div className="r">Case study on request →</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
