import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Prefs = { lite: boolean; reduced: boolean }
const Ctx = createContext<Prefs>({ lite: false, reduced: false })

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [lite, setLite] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // one-time frame sample: below 45fps the session runs in lite mode
  useEffect(() => {
    let raf = 0
    let frames = 0
    let start = 0
    let done = false
    const tick = (t: number) => {
      if (!start) start = t
      frames += 1
      if (t - start < 2000) raf = requestAnimationFrame(tick)
      else if (!done) {
        done = true
        const fps = (frames / (t - start)) * 1000
        if (fps < 45) setLite(true)
      }
    }
    const id = window.setTimeout(() => {
      raf = requestAnimationFrame(tick)
    }, 300)
    return () => {
      window.clearTimeout(id)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('lite', lite)
    document.documentElement.classList.toggle('rm', reduced)
  }, [lite, reduced])

  return <Ctx.Provider value={{ lite, reduced }}>{children}</Ctx.Provider>
}

export const usePrefs = () => useContext(Ctx)
