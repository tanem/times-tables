# Development

Node 24, as pinned in `.nvmrc`. Install the dependencies with `npm ci`, then install the browsers the end-to-end tests run in with `npx playwright install chromium webkit`. Installing also sets up a `commit-msg` hook that checks each commit message against Conventional Commits.

`npm run check` runs every check, in order: the Prettier format check, ESLint, `tsc --noEmit`, the Vitest tests and `npm run verify`. `npm run dev` starts the Vite dev server. CI runs the same checks on every pull request and on every push to `main`.

`npm run verify` builds the app and runs the Playwright tests against it, served by `vite preview` on a free port. A test also fails on a console error, a page error or a failed request. It writes a screenshot of each screen, the HTML report and the traces of any failures to `verify-results/`, which CI uploads as a workflow artifact. [The verify skill](../.claude/skills/verify-times-tables/SKILL.md) says when to run it, how to run part of it, how to look at the app and what evidence a pull request needs.

`npm run icons` regenerates the icons in `public/` from `public/icon.svg`, following `pwa-assets.config.ts`. The generated files are committed, so the script is only run when the source drawing changes.

The end-to-end tests cover the manifest, the precache list and an offline reload, but they run in a desktop browser. A deploy that touches the manifest or the service worker also needs the manual check on an iPad: add the app to the home screen from Safari, then launch it from the icon with the network off and confirm it opens.

## Screenshots

`npm run screenshots` takes the screenshots that `npm run verify` takes, and copies them to `docs/screenshots/` for the README: the Start screen, the Shop, the card, the feedback with the gem an answer paid, the end screen and the Parent view. They come from `e2e/screenshots.ts`, in WebKit at an iPad's portrait viewport of 820 × 1180 points at two pixels per point.

The script seeds an invented learner under the end-to-end fixtures' fixed clock and seed, so nothing in the images comes from a real learner. Nothing compares the images with the committed ones: WebKit renders differently across platforms, so a pixel diff would flake. Regenerate them by hand when the UI changes and commit them, as with the icons.

## Deployment

Pushes to `main` that pass the checks deploy to GitHub Pages at https://tanem.github.io/times-tables/.

## Dependency updates

Renovate opens dependency update pull requests, including majors, and merges them with a merge commit once the `check` job passes, so that job, which ends with the Playwright suite, is the only gate. Its first pull request pins every dependency to an exact version, and it also pins the workflow's actions to commit digests. It takes no release until it is 3 days old, except a fix for a vulnerability alert, which it takes at once. Alerts come from GitHub and, for direct dependencies, from the OSV database. Its pull requests carry the `internal` label, and the dependency dashboard issue lists what is pending and the OSV advisories that apply. TypeScript is capped below version 7 until typescript-eslint supports it.

## Working with agents

The instructions agents follow in this repo are in [`docs/agents/`](agents/). The work is planned on a map issue, the open issue labelled `wayfinder:map`, with the tickets as its sub-issues; at the time of writing that is [#36](https://github.com/tanem/times-tables/issues/36).
