import { defineConfig, devices } from '@playwright/test';

// The config `npm run verify` runs. It builds the app first, because vite
// preview serves dist as it finds it.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  outputDir: 'verify-results/traces',
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'verify-results/report' }],
    ...(process.env.CI ? [['github'] as const] : []),
  ],
  use: {
    // PREVIEW_PORT is set from the server's output, below.
    baseURL: `http://localhost:${process.env.PREVIEW_PORT}/times-tables/`,
    trace: 'retain-on-failure',
    // Fixes the date wording on the Parent view to the same day on every
    // machine.
    timezoneId: 'UTC',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    {
      // An iPad's portrait viewport at two pixels per point.
      name: 'screenshots',
      testMatch: 'screenshots.ts',
      use: {
        ...devices['Desktop Safari'],
        viewport: { width: 820, height: 1180 },
        deviceScaleFactor: 2,
      },
    },
  ],
  // Any free port, so that a server already running, perhaps from another
  // checkout, is never the one tested.
  webServer: {
    command: 'npm run preview -- --port 0',
    wait: { stdout: /localhost:(?<preview_port>\d+)\// },
  },
});
