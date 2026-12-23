import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import { usePrefs } from '../lib/prefs'

const EASE = [0.22, 1, 0.36, 1] as const

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'li' | 'tr'
  /** viewport margin for the reveal trigger; default fires at 60% of the viewport */
  margin?: string
}

/** Scroll reveal: fires once when the element reaches 60% of the viewport. */
export function Reveal({ children, delay = 0, y = 24, className, margin }: Props) {
  const { lite, reduced } = usePrefs()
  if (lite || reduced) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: margin ?? '0px 0px -40% 0px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </m.div>
  )
}
