import { useEffect, useRef, useState } from 'react'
import { usePrefs } from '../lib/prefs'

// how quickly the glow catches the pointer: lower trails more
const EASE = 0.1
// how much the glow swells while the pointer is moving
const MAX_SWELL = 0.16

export function CursorGlow() {
  const { lite, reduced } = usePrefs()
  const layerRef = useRef<HTMLDivElement>(null)
  const blobRef = useRef<HTMLDivElement>(null)
  const [fine, setFine] = useState(false)

  // no follower on touch or coarse pointers: nothing to follow, and it would stick
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const on = fine && !lite && !reduced

  useEffect(() => {
    const layer = layerRef.current
    const blob = blobRef.current
    if (!on || !layer || !blob) return

    let targetX = window.innerWidth * 0.5
    let targetY = window.innerHeight * 0.42
    let x = targetX
    let y = targetY
    let frame = 0
    let running = false

    const paint = () => {
      const dx = targetX - x
      const dy = targetY - y
      x += dx * EASE
      y += dy * EASE
      const swell = Math.min(Math.hypot(dx, dy) / 70, 1) * MAX_SWELL
      blob.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(1 + swell).toFixed(3)})`
      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        frame = requestAnimationFrame(paint)
      } else {
        running = false
      }
    }

    const move = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!running) {
        running = true
        frame = requestAnimationFrame(paint)
      }
    }

    const leave = () => {
      targetX = window.innerWidth * 0.5
      targetY = window.innerHeight * 0.42
      if (!running) {
        running = true
        frame = requestAnimationFrame(paint)
      }
    }

    blob.style.transform = `translate3d(${x}px, ${y}px, 0)`
    layer.classList.add('on')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(frame)
      running = false
      layer.classList.remove('on')
      blob.style.transform = ''
    }
  }, [on])

  if (!on) return null

  return (
    <div className="glow" ref={layerRef} aria-hidden="true">
      <div className="glow-blob" ref={blobRef} />
    </div>
  )
}
