import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePrefs } from '../lib/prefs'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [condensed, setCondensed] = useState(false)
  const [open, setOpen] = useState(false)
  const { reduced } = usePrefs()
  const loc = useLocation()

  useEffect(() => {
    const on = () => setCondensed(window.scrollY > 80)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setOpen(false), [loc.pathname])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const scroll = () => setOpen(false)
    window.addEventListener('keydown', esc)
    window.addEventListener('scroll', scroll, { passive: true })
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', esc)
      window.removeEventListener('scroll', scroll)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`chrome ${condensed ? 'on' : ''}`}>
        <Link to="/" className="brand" aria-label="Gautam Kumar, home">
          <span className="mark">GK</span>
          <span className="name">GAUTAM KUMAR</span>
        </Link>

        <div className="chrome-meta" aria-hidden="true">
          <div className="meta-col">
            <span>Based in</span>Patna, Bihar, India
          </div>
          <div className="meta-col">
            <span>Open to</span>Internships &amp; freelance
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a className="btn-contact" href="/#contact">
            <span className="arrow">→</span>Contact
          </a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.12 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav>
              {LINKS.map((l, i) => (
                <m.a
                  key={l.id}
                  href={`/#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0.12 : 0.4, delay: reduced ? 0 : 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l.label}
                </m.a>
              ))}
            </nav>
            <div className="foot">
              <a href="mailto:gautam.quad@medhaviskillsuniversity.in">gautam.quad@medhaviskillsuniversity.in</a>
              <a href="https://github.com/thegkc77-afk" target="_blank" rel="noreferrer noopener">
                github.com/thegkc77-afk ↗
              </a>
              <a href="https://www.linkedin.com/in/gautamkumarcharan" target="_blank" rel="noreferrer noopener">
                linkedin.com/in/gautamkumarcharan ↗
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
