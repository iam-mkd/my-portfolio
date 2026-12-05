import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

type Repo = {
  commits: number
  last: string
  weekly: number[]
  recent: { date: string; subject: string }[]
}
type Activity = { generated: string; weeks: number; repos: Record<string, Repo> }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const day = (iso: string, month: 'short' | 'long') =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month, timeZone: 'UTC' })

/** The bars of the stat fragment, drawn in the HTML so they show before (and without) the script. */
function bars(values: number[]) {
  const gap = 8
  const w = (400 - gap * (values.length - 1)) / values.length
  const max = Math.max(1, ...values)
  return values
    .map((v, i) => {
      const h = v === 0 ? 2 : (v / max) * 104
      return `<rect rx="3" x="${(i * (w + gap)).toFixed(2)}" y="${(120 - h).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"/>`
    })
    .join('')
}

/** One row of the WorldTree commit list in the app frame. */
function row(c: { date: string; subject: string }, generated: string) {
  const days = Math.round((Date.parse(generated) - Date.parse(c.date)) / 86_400_000)
  const age = days <= 0 ? 'today' : `${days}d`
  return `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${(days % 5) + 1}">WT</span><span class="ui-win__who">${day(c.date, 'short')}</span><span class="ui-win__sub">${esc(c.subject)}</span><span class="ui-win__st is-done" data-st>On main</span><span class="ui-win__age">${age}</span></li>`
}

/** Fills the %%activity:...%% placeholders in index.html from src/activity.json (npm run activity). */
function activity(): Plugin {
  return {
    name: 'activity',
    transformIndexHtml(html) {
      const data: Activity = JSON.parse(readFileSync(new URL('./src/activity.json', import.meta.url), 'utf8'))
      const weekStart = (i: number) => {
        const d = new Date(`${data.generated}T00:00:00Z`)
        d.setUTCDate(d.getUTCDate() - (data.weeks - 1 - i) * 7)
        return day(d.toISOString().slice(0, 10), 'short')
      }
      return html
        .replace(/<!--activity:rows:(\w+)-->/g, (_, name) =>
          data.repos[name].recent.slice(0, 5).map((c) => row(c, data.generated)).join('\n'),
        )
        .replace(/%%activity:axis:(\d)%%/g, (_, i) => weekStart(i === '0' ? 0 : Math.floor(data.weeks / 2)))
        .replace(/%%activity:(\w+):(\w+)%%/g, (whole, name, field) => {
          if (name === 'all' && field === 'commits')
            return String(Object.values(data.repos).reduce((n, r) => n + r.commits, 0))
          const r = data.repos[name]
          if (!r) throw new Error(`activity: ${name} is not in src/activity.json (no commit in 90 days, or a fork)`)
          const total = r.weekly.reduce((a, b) => a + b, 0)
          switch (field) {
            case 'commits':
              return String(r.commits)
            case 'total':
              return String(total)
            case 'values':
              return r.weekly.join(',')
            case 'zeros':
              return r.weekly.map(() => 0).join(',')
            case 'bars':
              return bars(r.weekly)
            case 'lastLong':
              return `on ${day(r.last, 'long')}`
            default:
              return whole
          }
        })
    },
  }
}

export default defineConfig({
  plugins: [activity()],
  build: { assetsDir: '_app', modulePreload: { polyfill: false } },
})
