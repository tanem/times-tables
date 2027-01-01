import { test } from './fixtures';

// Every other test relies on the fixtures to notice a problem in the browser,
// and would pass just the same if they stopped listening. This one causes a
// problem of each kind, all of which have to be noticed.
test('a console error, a page error, a missing file and a failed request are all noticed', async ({
  page,
  browserName,
  expectProblems,
}) => {
  await page.route('**/refused.png', (route) => route.abort());
  await page.goto('./');
  await page.evaluate(async () => {
    console.error('logged');
    queueMicrotask(() => {
      throw new Error('thrown');
    });
    await fetch('./missing.png');
    await fetch('./refused.png').catch(() => {});
  });
  expectProblems([
    'console error: logged',
    'page error: Error: thrown',
    '404: ./missing.png',
    'console error: Failed to load resource: the server responded with a status of 404 (Not Found) (./missing.png)',
    ...(browserName === 'chromium'
      ? [
          'request failed: ./refused.png (net::ERR_FAILED)',
          'console error: Failed to load resource: net::ERR_FAILED (./refused.png)',
        ]
      : ['request failed: ./refused.png (Blocked by Web Inspector)']),
  ]);
});
