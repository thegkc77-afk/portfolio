import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { bySlug, projects } from '../data/projects'
import { NotFound } from './NotFound'

export function ProjectDetail() {
  const { slug = '' } = useParams()
  const nav = useNavigate()
  const project = bySlug(slug)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') nav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nav])

  if (!project) return <NotFound />

  const i = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(i + 1) % projects.length]

  return (
    <main id="main" className="detail">
      <div className="wrap">
        <Link to="/#work" className="back">
          ← All work
        </Link>

        <div className="detail-head">
          <div>
            <div className="tag">
              {project.category} · {project.role}
            </div>
            <h1>{project.name}</h1>
            <p className="lede">{project.oneLine}</p>
            <div className="links" style={{ marginTop: 26 }}>
              {project.live && (
                <>
                  <a className="live" href={project.live} target="_blank" rel="noreferrer noopener">
                    Live demo ↗
                  </a>
                  <span className="sl">/</span>
                </>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer noopener">
                  Code ↗
                </a>
              )}
            </div>
          </div>
          <dl className="detail-meta">
            <div>
              <dt>Stack</dt>
              <dd>{project.stack}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.live ? 'Live' : 'In beta, no public build'}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>Solo, end to end</dd>
            </div>
          </dl>
        </div>

        {project.shot ? (
          <div className="detail-shot">
            <img
              src={`/shots/${project.shot}-1280.webp`}
              srcSet={`/shots/${project.shot}-640.webp 640w, /shots/${project.shot}-1280.webp 1280w`}
              sizes="(max-width: 1240px) 92vw, 1180px"
              width={1280}
              height={800}
              alt={`${project.name} home page`}
              style={{ viewTransitionName: `shot-${project.slug}` }}
            />
          </div>
        ) : null}

        <div className="detail-body">
          <section>
            <h2>What it does</h2>
            <ul>
              {project.detail.what.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>How it works</h2>
            <ul>
              {project.detail.how.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="detail-body" style={{ marginTop: 48, gridTemplateColumns: 'minmax(0,1fr)' }}>
          <div>
            <h2>What I&apos;d change</h2>
            <ul>
              {project.detail.change.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="next">
          <div>
            <div className="lbl">Next project</div>
            <Link to={`/work/${next.slug}`} viewTransition>
              {next.name} <span className="ar">→</span>
            </Link>
          </div>
          <Link to="/#work" className="back">
            All work ↑
          </Link>
        </div>
      </div>
    </main>
  )
}
