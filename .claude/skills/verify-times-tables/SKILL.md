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
- **Docs, or unit tests only**: nothing from here but the line below saying that nothing visible changed.

Then show what changed on screen:

- **A visible change**: before and after screenshots of only the views that changed, side by side.
- **Movement, such as an animation or a loading state**: a short video, only when a still image cannot show it.
- **Nothing visible changed**: no images, just one line saying so.

An attached file is public when the repository is, so show only an invented learner. Never commit one: the README's images are separate. Save them outside the repository, in `<media>` below.

Commit your work, run `git switch --detach "$(git merge-base origin/main HEAD)"`, and build and serve the app as above and save `before.png`. Then `git switch -`, build and serve it again and save `after.png`.

Each `open` starts with nothing saved, so make the same clicks both times; the facts are random. For gems or past drills, `state-save <media>/state.json` after the first click, edit it as `src/model/progress.ts` allows, then `state-load` it and `reload`, on the same port.

Show only what changed: use a small window, or give `screenshot` a selector to crop to one element. A video needs a window at least 500 wide. Leave out the `video` lines if you do not need one:

```
npx --no-install playwright cli open <url>
npx --no-install playwright cli resize 500 700
npx --no-install playwright cli click "text=6s"
npx --no-install playwright cli video-start <media>/after.webm --size 500x700
npx --no-install playwright cli click "text=Practise"
npx --no-install playwright cli screenshot --filename=<media>/after.png
npx --no-install playwright cli video-stop
npx --no-install playwright cli close
```

Put this in the description, `<media>/body.md`. Keep the blank line above the video, which makes it a player:

```markdown
| Before                     | After                    |
| -------------------------- | ------------------------ |
| ![Blue keys](./before.png) | ![Red keys](./after.png) |

![Recording](./after.webm)
```

Attach the files with `gh` 2.103 or later, which replaces those paths, then check them on the PR page. `gh pr edit <number>` takes the same flags. If you cannot attach them, say so in the PR and ask a person to add them.

```
gh pr create --title "<title>" --body-file <media>/body.md --attach <media>/before.png --attach <media>/after.png --attach <media>/after.webm
```
