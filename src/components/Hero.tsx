import { m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePrefs } from '../lib/prefs'
import { StructureFlowCollection } from '../shaders/structure-flow/StructureFlowCollection'
import { Scramble } from './Scramble'

const EASE = [0.22, 1, 0.36, 1] as const

const HERO_KEY = 'gk-hero-played'

export function Hero() {
  const { reduced } = usePrefs()
  const [skip] = useState(() => {
    try {
      return sessionStorage.getItem(HERO_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      sessionStorage.setItem(HERO_KEY, '1')
    } catch {
      /* private mode, the animation just plays again */
    }
  }, [])

  // once per session: the entrance does not replay when the reader comes back
  const still = skip || reduced
  const d = (delay: number) => (still ? { duration: 0.12, delay: 0 } : { duration: 0.5, delay, ease: EASE })
  const from = (y: number) => (skip ? false : { opacity: 0, y })

  return (
    <section className="hero" id="top">
      <m.div
        className="grid-bg"
        aria-hidden="true"
        initial={skip ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={still ? { duration: 0.12 } : { duration: 0.6, ease: 'linear' }}
      />
      <div className="shader-frame">
        <StructureFlowCollection variant="structure-flow" speed={reduced ? 0 : 1} pointSize={0.08} opacity={0.4} maskStart={0.2} maskSolid={0.5} />
      </div>
      <span className="spark a" aria-hidden="true" />
      <span className="spark b" aria-hidden="true" />
      <span className="spark c" aria-hidden="true" />

      <m.p className="hi" initial={from(12)} animate={{ opacity: 1, y: 0 }} transition={d(0.14)}>
        Hi, I&apos;m Gautam Kumar
      </m.p>

      <h1 className="giant">
        <span style={{ display: 'block', overflow: 'hidden' }}>
          <m.span
            style={{ display: 'block' }}
            initial={skip ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={still ? { duration: 0.12 } : { duration: 0.7, delay: 0.2, ease: EASE }}
          >
            Full-Stack
          </m.span>
        </span>
        <span className="l2" style={{ display: 'block', overflow: 'hidden' }}>
          <m.span
            style={{ display: 'block' }}
            initial={skip ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={still ? { duration: 0.12 } : { duration: 0.7, delay: 0.26, ease: EASE }}
          >
            <Scramble text="DEVELOPER" delay={700} play={!skip} />
          </m.span>
        </span>
      </h1>

      <m.p className="hero-sub" initial={from(16)} animate={{ opacity: 1, y: 0 }} transition={d(0.42)}>
        I build web apps end to end. React and TypeScript in front, Node, Express and MongoDB behind.{' '}
        <b>Five projects are live right now, one is still in progress.</b>
      </m.p>

      <div className="cta-row">
        <m.a
          className="cta"
          href="#work"
          initial={from(16)}
          animate={{ opacity: 1, y: 0 }}
          transition={d(0.5)}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
          }}
        >
          See the work <span className="ar">↓</span>
        </m.a>
        <m.a
          className="cta ghost"
          href="https://github.com/thegkc77-afk"
          target="_blank"
          rel="noreferrer noopener"
          initial={from(16)}
          animate={{ opacity: 1, y: 0 }}
          transition={d(0.56)}
        >
          GitHub <span className="ar">↗</span>
        </m.a>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <div className="chev" />
      </div>
    </section>
  )
}
