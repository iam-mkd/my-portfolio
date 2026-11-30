import { m } from 'motion/react'
import { toneOf, useChaos } from '../chaos'
import { impact, tracks } from '../content'
import { tools } from '../logos'
import { Logo } from './Logo'
import { Live } from './Live'

const EASE = [0.22, 1, 0.36, 1] as const

export function Build() {
  const { services } = useChaos()
  // The section badge reflects the worst of the three services.
  const worst = (['ai', 'exp', 'work'] as const).map((id) => services[id].st).find((st) => st !== 'ok') ?? 'ok'

  return (
    <section id="build" className="section" aria-labelledby="build-title">
      <header className="section-head">
        <h2 id="build-title">What I build</h2>
        <Live st={worst} />
      </header>
      <ul className="tracks">
        {tracks.map((t, i) => {
          const st = services[t.service].st
          return (
            <m.li
              key={t.title}
              className="track"
              data-tone={st === 'ok' ? undefined : toneOf(st)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              <h3>{t.title}</h3>
              <p>{t.body}</p>
              <p className="track-proof">
                {t.proof.value}
                <small>{t.proof.label}</small>
              </p>
              <ul className="tool-chips">
                {t.tools.map((k) => (
                  <li key={k} className="tool-chip">
                    <Logo tool={tools[k]} size={16} />
                    <span>{tools[k].name}</span>
                  </li>
                ))}
              </ul>
            </m.li>
          )
        })}
      </ul>

      <header className="section-head section-head--sub">
        <h3 className="sub-heading">What changed, measured</h3>
        <p className="section-note">Figures from my résumé</p>
      </header>
      <ul className="impact">
        {impact.map((x, i) => (
          <m.li
            key={x.label}
            className="impact-card"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
          >
            <p className="impact-top">
              <span className="impact-value">{x.value}</span>
              <span>{x.label}</span>
            </p>
            <div className="impact-rows" aria-hidden>
              {(['before', 'after'] as const).map((k, j) => (
                <div key={k} className="impact-row" data-after={k === 'after' || undefined}>
                  <span>{k}</span>
                  <span className="impact-track">
                    <m.span
                      style={{ width: `${x[k].width}%` }}
                      variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                      transition={{ duration: 1.1, delay: 0.1 + i * 0.05 + j * 0.25, ease: EASE }}
                    />
                  </span>
                  <b>{x[k].label}</b>
                </div>
              ))}
            </div>
            <p className="impact-note">{x.note}</p>
          </m.li>
        ))}
      </ul>
    </section>
  )
}
