import { useEffect, useRef, useState } from 'react'
import { usePrefs } from '../lib/prefs'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#/\\<>*+'

/** One letter scramble that settles on the real word. Desktop only. */
export function Scramble({ text, delay = 700, play = true }: { text: string; delay?: number; play?: boolean }) {
  const { lite, reduced } = usePrefs()
  const [out, setOut] = useState(text)
  const [desktop, setDesktop] = useState(false)
  const done = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setDesktop(mq.matches)
    const on = () => setDesktop(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (!play || !desktop || lite || reduced || done.current) return
    let raf = 0
    const total = 480
    const start = performance.now() + delay
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / total))
      if (p >= 1) {
        done.current = true
        setOut(text)
        return
      }
      const settled = Math.floor(p * text.length)
      setOut(
        text
          .split('')
          .map((c, i) => (i < settled || c === '-' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join(''),
      )
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [desktop, lite, reduced, text, delay, play])

  return <span aria-hidden="true">{out}</span>
}
