# Design rules

Rules the owner of this portfolio has set or confirmed. Follow them when building or changing any part of the site.

## Content

- **The site shows only repositories that are original work and still active: not a fork, not archived, and at least one commit in the last 90 days. Never list practice, tutorial or forked repositories, and never add a project by hand that has not passed that test.**
  Why: only projects being actively built should represent the owner.
  Check: `scripts/activity.mjs` (`npm run activity`) leaves out forks, archived repositories and anything with no commit in 90 days, and the build fails if `index.html` names a project missing from `src/activity.json`. To add a project, add it to `REPOS` in that script.
  <!-- 2026-12-05: "only showing relevant github projects that is actively worked on, should not show practice or forked repos". Applies to this project only. -->

## Layout

- **The hero leads with real output from the owner's own tools (a terminal run, eval results), never a career story or a statement of views. The Citi background stays one clause in the intro.**
  Why: the work itself is the strongest signal; a career story reads as a claim rather than proof.
  <!-- 2026-12-05: picked "Proof first" over the "Then and now" (Citi beside each tool) and engineer's-notebook hero directions: "1 looks better, lets go with it". Reason confirmed. -->

- **On a laptop or desktop (1024px and up) the lime "Test agents like any other code" band is a slim strip, about 400px tall: the statement on the left, the three failures on the right. It is the one section exempt from the taste skill's one-section-per-screen rule.**
  Why: at full screen height the band looked too big on a 1080p laptop, "like a sore thumb in middle of like clean UI".
  Check: the layout checker's `screen-short` and `screen-height` findings for `#principle` are expected at 1024px and up; any other finding still gets fixed.
  <!-- 2026-12-06: "That bar looks way too big actually in my laptop, which is like 1080p... just trim it down a bit". -->

## Colour

- **The page is black (`#0a0a0a`, surfaces `#141414`) with one accent, acid lime `#c6ff3d`, and ink `#0a0a0a` on lime. Lime marks actions and proof: buttons, the `$` prompts and passing lines in the terminal, the hero's numbers, links, the hero's halftone sphere and the statement band. The statement band is the only full lime area; other grounds (the ScoutFlow frame, the commit cards) stay dark with no lime wash. No second accent (terminal output is grey, with passes in lime and warnings in amber), no blue left over from the old palette, and no sparkle icons.**
  Why: the owner wanted a dark site with a neon accent and picked acid lime over electric blue, cyan, green, pink, orange, yellow and red; it has the highest contrast on black (16.8:1) and reads as terminal output.
  Check: no hex colour in `index.html` outside the `:root` block, the terminal and the lime grounds; the lit card grounds (`--ground-*`) stay dark.
  <!-- 2026-12-06: compared eight accents on black; "Acid lime is the best color out of all the designs you have made so far". -->
  <!-- 2026-12-06: approved the unslop polish pass ("Apply all fixes"): ScoutFlow frame dark, lime washes and the mint terminal green removed. -->

## Motion

- **Tabs switched from the keyboard (arrow keys, Home, End) change instantly: no indicator slide, no panel fade. Only a pointer click animates.**
  Why: no issues should be seen on the final product, and keyboard users step through tabs quickly enough that waiting on each fade reads as lag.
  <!-- 2026-12-05: approved the review finding; "fix all minor issues, no issues should be seen on the final product" -->

- **A tab's label colour never animates separately from its selected highlight. Draw the highlight as a copy of the tab row in the selected colours (one continuous ink layer, labels in `--bg`), clipped with `clip-path: inset(... round 999px)` to the chosen tab, and animate only the clip-path (240ms, `cubic-bezier(0.77, 0, 0.175, 1)`).**
  Why: no issues should be seen on the final product; a label on a different curve from its highlight is briefly dark-on-dark or light-on-light. The hero's project tabs in `index.html` are the reference implementation.
  <!-- 2026-12-05: approved the review finding; "fix all minor issues, no issues should be seen on the final product" -->

## Review

- **Fix every finding from a design or animation review, minor ones included, before calling the work done. Never leave a known issue on the shipped page.**
  Why: no issues should be seen on the final product.
  <!-- 2026-12-05: "fix all minor issues, no issues should be seen on the final product" -->
