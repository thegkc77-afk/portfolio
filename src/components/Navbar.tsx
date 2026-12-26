import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { usePrefs } from '../lib/prefs'
import { useScrollSpy } from '../lib/useScrollSpy'

type NavLink = { id: string; label: string; to?: string }

const LINKS: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'games', label: 'Games', to: '/games' },
]

export function Navbar() {
  const [condensed, setCondensed] = useState(false)
  const [open, setOpen] = useState(false)
  const { reduced } = usePrefs()
  const loc = useLocation()
  const nav = useNavigate()
  const spy = useScrollSpy(['top', 'about', 'stack', 'work', 'contact'])

  useEffect(() => {
    const on = () => {
      setCondensed(window.scrollY > 80)
    }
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

  const active = loc.pathname.startsWith('/games') ? 'games' : spy

  const href = (l: NavLink) => l.to ?? `/#${l.id}`

  const go = (l: NavLink) => (e: React.MouseEvent) => {
    setOpen(false)
    if (l.to) {
      e.preventDefault()
      nav(l.to)
      return
    }
    if (loc.pathname === '/') {
      e.preventDefault()
      document.getElementById(l.id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header className={`capsule ${condensed ? 'on' : ''}`}>
        <Link to="/" className="brand" aria-label="Gautam Kumar, home" onClick={() => setOpen(false)}>
          <span className="mark">GK</span>
          <span className="name">GAUTAM KUMAR</span>
        </Link>

        <nav className="cap-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={href(l)}
              onClick={go(l)}
              className={active === l.id ? 'on' : ''}
              aria-current={active === l.id ? 'true' : undefined}
            >
              <span className="pip" />
              {l.label}
            </a>
          ))}
        </nav>

        <div className="cap-right">
          <a className="cap-cta" href="/#contact" onClick={go({ id: 'contact', label: 'Contact' })}>
            Contact <span className="ar">→</span>
          </a>
          <button
            className={`menu-btn ${open ? 'open' : ''}`}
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
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="menu-top">
              <div className="brand">
                <span className="mark">GK</span>
                <span className="name">GAUTAM KUMAR</span>
              </div>
              <button className="menu-btn open" aria-label="Close menu" onClick={() => setOpen(false)}>
                <i />
              </button>
            </div>

            <nav className="menu-links">
              {LINKS.map((l) => (
                <m.a
                  key={l.id}
                  href={href(l)}
                  onClick={go(l)}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0.12 : 0.4, delay: reduced ? 0 : 0.04 * LINKS.indexOf(l), ease: [0.22, 1, 0.36, 1] }}
                >
                  <span>{l.label}</span>
                </m.a>
              ))}
            </nav>

            <div className="menu-foot">
              <a className="menu-mail" href="mailto:gautam.quad@medhaviskillsuniversity.in">
                gautam.quad@medhaviskillsuniversity.in
              </a>
              <div className="menu-profiles">
                <a href="https://github.com/thegkc77-afk" target="_blank" rel="noreferrer noopener">
                  GitHub ↗
                </a>
                <a href="https://www.linkedin.com/in/gautamkumarcharan" target="_blank" rel="noreferrer noopener">
                  LinkedIn ↗
                </a>
                <a href="https://wa.me/918298258664" target="_blank" rel="noreferrer noopener">
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
