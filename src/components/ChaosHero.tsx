import { AnimatePresence, m } from 'motion/react'
import { SERVICES, toneOf, useChaos, type ServiceState } from '../chaos'
import { profile } from '../content'

const EASE = [0.22, 1, 0.36, 1] as const

function Service({ s, state }: { s: (typeof SERVICES)[number]; state: ServiceState }) {
  const { st, note } = state
  const busy = st === 'retry' || st === 'down' || st === 'start'
  const tone = toneOf(st)
  return (
    <m.li layout className="svc" data-tone={tone} transition={{ duration: 0.35, ease: EASE }}>
      <div className="svc-head">
        <span className="svc-name">
          {s.name}
          <small>{s.route}</small>
        </span>
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={st + note}
            className="badge"
            data-tone={tone}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            {st === 'ok' ? `healthy · ${s.ms} ms` : note}
          </m.span>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {busy ? (
          <m.div
            key="busy"
            className="svc-body"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <span className="skeleton" style={{ width: '92%' }} />
            <span className="skeleton" style={{ width: '64%' }} />
            <span className="progress">
              <span />
            </span>
          </m.div>
        ) : (
          <m.p
            key="ok"
            className="svc-body"
            data-faded={st === 'open' || st === 'half' || undefined}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {s.ok}
          </m.p>
        )}
      </AnimatePresence>
    </m.li>
  )
}

function SystemPanel() {
  const { services, log, running } = useChaos()
  return (
    <figure className="system enter enter-2" aria-labelledby="system-title">
      <figcaption className="system-head">
        <b id="system-title">mrinmoydas.dev · production</b>
        <span className="mono">{running ? 'chaos test running' : 'all services healthy'}</span>
      </figcaption>
      <ul className="svcs">
        {SERVICES.map((s) => (
          <Service key={s.id} s={s} state={services[s.id]} />
        ))}
      </ul>
      <ol className="event-log" role="log" aria-live="polite" aria-label="Event log">
        {log.length === 0 ? (
          <li className="idle">
            <span className="t">+0.00s</span>
            <span>waiting for a fault… press Inject a fault</span>
          </li>
        ) : (
          <AnimatePresence initial={false}>
            {log.map((l) => (
              <m.li
                key={l.id}
                layout="position"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <span className="t">{l.t}</span>
                <span className="ev" data-tone={l.tone}>
                  {l.event}
                </span>
                <span className="detail">{l.detail}</span>
              </m.li>
            ))}
          </AnimatePresence>
        )}
      </ol>
    </figure>
  )
}

export function ChaosHero() {
  const { inject, nextFault } = useChaos()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="status-pill enter">
          <span className="status-dot" aria-hidden />
          {profile.availability}
        </span>
        <h1 id="hero-title" className="hero-title">
          <span className="enter">Go on.</span>
          <span className="enter enter-1">Break my portfolio.</span>
        </h1>
        <p className="hero-intro enter enter-2">{profile.intro}</p>
        <div className="hero-actions enter enter-3">
          <m.button
            type="button"
            className="btn btn--hot"
            onClick={inject}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            Inject a fault
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={nextFault.id}
                className="btn-sub"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 0.75, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                {nextFault.label}
              </m.span>
            </AnimatePresence>
          </m.button>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
            View résumé
            <span className="btn-sub">PDF</span>
          </a>
        </div>
        <p className="hero-note enter enter-3">
          {profile.name} · {profile.role} · {profile.location}. Faults are simulated in your browser; nothing here is
          actually broken, which is the point.
        </p>
      </div>
      <SystemPanel />
    </section>
  )
}
