import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const positions = new Map<string, number>()

export function ScrollManager() {
  const loc = useLocation()
  const nav = useNavigationType()

  useEffect(() => {
    const hash = loc.hash.replace('#', '')
    if (hash) {
      const el = document.getElementById(hash)
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    if (nav === 'POP') {
      const y = positions.get(loc.key) ?? 0
      window.setTimeout(() => window.scrollTo(0, y), 90)
    } else {
      window.scrollTo(0, 0)
    }
    return () => {
      positions.set(loc.key, window.scrollY)
    }
  }, [loc.key, loc.hash, nav])

  return null
}
