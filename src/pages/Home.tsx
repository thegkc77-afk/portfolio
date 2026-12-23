import { m } from 'framer-motion'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Dock } from '../components/Dock'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Skills } from '../components/Skills'
import { Work } from '../components/Work'
import { usePrefs } from '../lib/prefs'

export function Home() {
  const { reduced } = usePrefs()
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>
      <Footer />
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0.12 } : { duration: 0.4, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        <Dock />
      </m.div>
    </>
  )
}
