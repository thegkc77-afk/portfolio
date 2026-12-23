import { m } from 'framer-motion'
import { usePrefs } from '../lib/prefs'
import { Reveal } from './Reveal'

const EASE = [0.22, 1, 0.36, 1] as const

const FACTS = [
  { k: 'Now', v: 'VibeMatch', s: 'React Native social app, in beta' },
  { k: 'Focus', v: 'Full-stack', s: 'React, Node, MongoDB' },
  { k: 'Studying', v: 'B.Tech CSE (AI & ML)', s: '2025 – 2029' },
  { k: 'Based', v: 'Patna, Bihar, India', s: 'IST, UTC+5:30' },
]

const STACK = ['TypeScript', 'React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind', 'JWT', 'Zod', 'Vite']

function Line({ children, i, reduced }: { children: React.ReactNode; i: number; reduced: boolean }) {
  return (
    <span className="line">
      <m.span
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '0px 0px -40% 0px' }}
        transition={reduced ? { duration: 0.12 } : { duration: 0.6, delay: i * 0.06, ease: EASE }}
      >
        {children}
      </m.span>
    </span>
  )
}

export function About() {
  const { reduced } = usePrefs()
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="sec-label">
          <span className="n">03</span> About
        </div>
        <div className="about-grid">
          <p className="statement">
            <Line i={0} reduced={reduced}>
              I&apos;m 19, in my second year of CSE, and I&apos;ve
            </Line>{' '}
            <Line i={1} reduced={reduced}>
              already shipped <em>five products</em>: a scrap
            </Line>{' '}
            <Line i={2} reduced={reduced}>
              marketplace, a travel savings app, a
            </Line>{' '}
            <Line i={3} reduced={reduced}>
              furniture store, a blog platform and a social
            </Line>{' '}
            <Line i={4} reduced={reduced}>
              app. I learn by building <span className="acc">the whole thing</span>,
            </Line>{' '}
            <Line i={5} reduced={reduced}>
              from schema to deploy.
            </Line>
          </p>

          <dl className="facts">
            {FACTS.map((f, i) => (
              <Reveal key={f.k} delay={i * 0.08} y={20}>
                <div className="fact">
                  <dt>{f.k}</dt>
                  <dd>
                    {f.v}
                    <small>{f.s}</small>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="stack-strip">
          <div className="lbl">Stack</div>
          <div className="marquee">
            <div className="track">
              {[0, 1].map((n) => (
                <div className="group" key={n} aria-hidden={n === 1}>
                  {STACK.map((s, i) => (
                    <span key={s}>
                      {s}
                      {i < STACK.length - 1 && <i> /</i>}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
