# Mrinmoy Kumar Das, portfolio

A one-page site for the developer tools I'm building for AI agents. It shows only projects that are original work and still active: [WorldTree](https://github.com/iam-mkd/WorldTree), [RunWeave](https://github.com/iam-mkd/RunWeave), [AgentScope](https://github.com/iam-mkd/AgentScope), [ScoutFlow](https://github.com/iam-mkd/ScoutFlow) and [RaceOrbit](https://github.com/iam-mkd/RaceOrbit). Practice projects and forks stay on GitHub. Below the projects it says who I am: an About section, my experience at TCS on Citi's card systems, and the stack I work with.

The page is static HTML (`index.html`) built with Vite. Its design system lives in `public/assets` and comes from the tasteskill design kit (`.agents/skills/design-taste-frontend`).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Commit activity

The activity charts and the WorldTree commit list come from each repository's real git history:

```bash
npm run activity
```

This clones each repository, counts commits by week for the last 13 weeks and writes `src/activity.json`. A repository is left out when it is a fork, is archived or has had no commit in 90 days. The build then fills the `%%activity:...%%` placeholders in `index.html` from that file. Run it before each deploy.

To add a project, add it to `REPOS` in `scripts/activity.mjs` and give it a section in `index.html`.

## Scripts

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the dev server                           |
| `npm run build`    | Build to `dist/`                               |
| `npm run preview`  | Serve the production build                     |
| `npm run activity` | Refresh commit data from GitHub                |
| `npm run format`   | Format with Prettier                           |

## Deploy

Vercel detects Vite automatically: framework preset Vite, build command `npm run build`, output directory `dist`.
