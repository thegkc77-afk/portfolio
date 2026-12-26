import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { Games } from '../components/Games'
import { Hero } from '../components/Hero'
import { Skills } from '../components/Skills'
import { Work } from '../components/Work'

export function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <Skills />
        <Work />
        <Games />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
