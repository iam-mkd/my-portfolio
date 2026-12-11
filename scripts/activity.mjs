#!/usr/bin/env node
/**
 * Reads the real commit history of the projects the site shows and writes src/activity.json.
 *
 * A project is shown only when it is original work that is still being worked on:
 *   - not a fork and not archived (checked through the GitHub API when it answers),
 *   - at least one commit in the last ACTIVE_DAYS days.
 * Anything that fails the rule is reported and left out of the JSON, so the page never shows it.
 *
 *   npm run activity            # refresh the data, then npm run build
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const OWNER = 'iam-mkd'
const REPOS = ['WorldTree', 'RunWeave', 'ScoutFlow', 'AgentScope', 'RaceOrbit']
const WEEKS = 13
const ACTIVE_DAYS = 90
const DAY = 86_400_000

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()

async function repoMeta(name) {
  try {
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${name}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-activity-script' },
    })
    if (!res.ok) return null
    const r = await res.json()
    return { fork: r.fork, archived: r.archived, stars: r.stargazers_count }
  } catch {
    return null
  }
}

const tmp = mkdtempSync(join(tmpdir(), 'activity-'))
const now = Date.now()
// weeks end on the coming Sunday, so the last bar is the current week
const end = new Date(now)
end.setUTCHours(0, 0, 0, 0)
end.setUTCDate(end.getUTCDate() + ((7 - end.getUTCDay()) % 7) + 1)
const start = end.getTime() - WEEKS * 7 * DAY

const out = { generated: new Date(now).toISOString().slice(0, 10), weeks: WEEKS, repos: {} }

try {
  for (const name of REPOS) {
    const dir = join(tmp, name)
    git(['clone', '--quiet', '--bare', '--filter=blob:none', `https://github.com/${OWNER}/${name}.git`, dir])
    const log = git(['log', '--format=%ct%x09%as%x09%s'], dir)
      .split('\n')
      .filter(Boolean)
      .map((l) => {
        const [t, date, ...s] = l.split('\t')
        return { t: +t * 1000, date, subject: s.join('\t') }
      })
    const meta = await repoMeta(name)
    const last = log[0]
    const active = now - last.t <= ACTIVE_DAYS * DAY
    if (meta?.fork || meta?.archived || !active) {
      console.warn(`skip ${name}: ${meta?.fork ? 'fork' : meta?.archived ? 'archived' : `no commit in ${ACTIVE_DAYS} days`}`)
      continue
    }
    const weekly = Array(WEEKS).fill(0)
    for (const c of log) {
      if (c.t < start) continue
      const i = Math.floor((c.t - start) / (7 * DAY))
      if (i >= 0 && i < WEEKS) weekly[i]++
    }
    const tags = git(['tag', '--sort=-creatordate'], dir).split('\n').filter(Boolean)
    out.repos[name] = {
      commits: log.length,
      first: log.at(-1).date,
      last: last.date,
      latestTag: tags[0] ?? null,
      weekly,
      recent: log.slice(0, 12).map(({ date, subject }) => ({ date, subject })),
    }
    console.log(`${name}: ${log.length} commits, last ${last.date}, ${weekly.reduce((a, b) => a + b, 0)} in ${WEEKS} weeks`)
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

writeFileSync(new URL('../src/activity.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')
console.log('wrote src/activity.json')
