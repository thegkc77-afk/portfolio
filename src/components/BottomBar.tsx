import type { ReactElement } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePrefs } from '../lib/prefs'
import { useScrollSpy } from '../lib/useScrollSpy'

type Item = { id: string; label: string; icon: string; to?: string }

const ITEMS: Item[] = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'about' },
  { id: 'stack', label: 'Stack', icon: 'stack' },
  { id: 'work', label: 'Project', icon: 'work' },
  { id: 'games', label: 'Games', icon: 'games', to: '/games' },
  { id: 'contact', label: 'Contact', icon: 'contact' },
]

const ICONS: Record<string, ReactElement> = {
  about: <path d="M12 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2ZM4.8 20.6c0-3.7 3.2-6 7.2-6s7.2 2.3 7.2 6" />,
  home: <path d="M3 10.5 12 3l9 7.5M5.5 9.5V20h13V9.5M9.5 20v-5.5h5V20" />,
  work: <path d="M3 8.5h18v11H3zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M3 13h18" />,
  games: <path d="M7.5 8.5h9a4.5 4.5 0 0 1 4.4 3.6l.9 4.2a2.4 2.4 0 0 1-4.3 1.9l-1-1.4H7.5l-1 1.4a2.4 2.4 0 0 1-4.3-1.9l.9-4.2A4.5 4.5 0 0 1 7.5 8.5ZM7 12v3M5.5 13.5h3M16 12.6h.01M18 14.6h.01" />,
  stack: <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3ZM4 12.5 12 17l8-4.5M4 16.5 12 21l8-4.5" />,
  contact: <path d="M4 5.5h16v11H9l-5 4v-15Z" />,
}

export function BottomBar() {
  const { reduced } = usePrefs()
  const loc = useLocation()
  const nav = useNavigate()
  const spy = useScrollSpy(['top', 'about', 'stack', 'work', 'contact'])
  const active = loc.pathname.startsWith('/games') ? 'games' : spy

  const go = (item: Item) => (e: React.MouseEvent) => {
    if (item.to) {
      e.preventDefault()
      nav(item.to)
      return
    }
    if (loc.pathname !== '/') return
    e.preventDefault()
    document.getElementById(item.id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="bottom-bar">
      <nav aria-label="Sections">
        {ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.to ?? `/#${item.id}`}
            onClick={go(item)}
            className={active === item.id ? 'on' : ''}
            aria-current={active === item.id ? 'true' : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              {ICONS[item.icon]}
            </svg>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
