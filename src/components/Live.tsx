import { AnimatePresence, m } from 'motion/react'
import { liveLabel, toneOf, type Status } from '../chaos'

const EASE = [0.22, 1, 0.36, 1] as const

/** Small status badge for a section: green when live, amber or red under a fault. */
export function Live({ st }: { st: Status }) {
  return (
    <span className="live" data-tone={toneOf(st)}>
      <span className="live-dot" aria-hidden />
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={st}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {liveLabel[st]}
        </m.span>
      </AnimatePresence>
    </span>
  )
}
