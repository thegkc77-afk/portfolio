import { useEffect, useState } from 'react'
import { useScrollSpy } from '../lib/useScrollSpy'

const ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Project' },
  { id: 'contact', label: 'Contact' },
]

export function Dock() {
  const spy = useScrollSpy(['top', 'about', 'stack', 'work', 'contact'])
  const [atTop, setAtTop] = useState(true)
  useEffect(() => {
    const on = () => setAtTop(window.scrollY < window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const active = atTop ? 'work' : spy
  return (
    <nav className="dock" aria-label="Sections">
      {ITEMS.map((i) => (
        <a
          key={i.id}
          className={`item ${active === i.id ? 'on' : ''}`}
          href={`/#${i.id}`}
          aria-current={active === i.id ? 'true' : undefined}
        >
          <span className="dot" />
          {i.label}
        </a>
      ))}
      <span className="sep" />
      <span className="live">
        <span className="pulse" />
        Open to work
      </span>
    </nav>
  )
}
