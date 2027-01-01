---
name: verify-times-tables
description: Checks the built app in Chromium and WebKit and takes a screenshot of each screen. Use before opening a PR that touches src/, public/, index.html, e2e/, dependencies or the build, and to see the app running.
---

# Verify times-tables

`npm run verify` builds the app and runs the Playwright suite against it in both browsers. A test fails on a console error, a page error or a failed request, as well as on its own assertions. It is the last step of `npm run check`, so a passing `npm run check` has already run it.

## Run it

```
npm run verify
npm run verify -- shop --project=webkit
npm run verify -- --project=screenshots
```

The second runs only `e2e/shop.spec.ts`, in WebKit. The third only takes the screenshots. Each run clears `verify-results` first, and a run of chosen specs like the second takes no screenshots.

Then look at `verify-results/screenshots/<screen>.png` for each screen your change affects: `start`, `shop`, `parent`, `card`, `feedback` and `end`. A pass means the assertions held, not that the screen looks right. They show an iPad in portrait, while most tests run at a desktop size, in landscape. For a failure, the output names a trace, and `verify-results/report` has the whole run.

New behaviour gets a test in the `e2e/*.spec.ts` file for its screen or feature. Import `test` from `e2e/fixtures.ts`, which adds the error check, stops the clock and fixes the random draws, so never wait for a length of real time in one. A test that causes an error on purpose passes the exact list to `expectProblems`, as `e2e/problems.spec.ts` does. A new screen needs a screenshot in `e2e/screenshots.ts`, from the invented learner there and never a real one.

## Look at the app

```
npm run build && npm run preview
```

This stays in the foreground, so run it in the background and wait for the `Local:` line. Open the URL it prints with whatever browser tool you have, and use the app as the learner would. Here the clock runs and the draws are random, which the tests never see. If the port is taken, that is another server, perhaps from another checkout: use `npm run preview -- --port 0` for a free one. Build again after an edit, or use `npm run dev`, which reloads by itself but has no service worker. Stop the server when you are done.

## Evidence for the PR

- **`src/`, `public/`, `index.html`, a dependency or the build**: the result of a full `npm run verify`, and what you saw on the screens that changed.
- **A bug fix that a browser can show**: also a test that fails without the fix, and the failure it gave.
- **A change to how a screen in the README looks**: also the images from `npm run screenshots`, committed.
- **The manifest or the service worker**: also the check on an iPad in `docs/development.md`. It needs a person, so say in the PR that it has not been done until they answer.
- **Docs, or unit tests only**: nothing from here.
