// playwright.config.js  (keep your file's own top lines if they differ)
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'
dotenv.config({ path: `env/.env.${process.env.TEST_ENV || 'sit'}`});
dotenv.config({ path: `.env`})
// console.log(process.env.BASE_URL);


/**
 * Playwright settings for every run: test files, timeouts, reports, browser options and projects.
 * @type {import('@playwright/test').PlaywrightTestConfig}
 */
export default defineConfig({
  // ---------- WHERE TESTS ARE ----------
  testDir: './tests',             // folder to look in
  testMatch: '**/*.spec.js',      // which files count as tests
  outputDir: 'test-results',      // traces, screenshots, videos land here

  // ---------- TIMING ----------
  timeout: 300_000,                // max time for ONE whole test (the 30s you just hit)
  expect: { timeout: 5_000 },     // how long expect() keeps retrying

  // ---------- RUNNING ----------
  fullyParallel: true,            // tests inside one file also run in parallel
  workers: process.env.CI ? 2 : undefined, // undefined = half your CPU cores
  retries: process.env.CI ? 2 : 0,         // rerun failures (only on CI here)
  forbidOnly: !!process.env.CI,   // fail the build if someone left test.only in

  // ---------- REPORTS ----------
  reporter: [
    ['list', { printSteps: true }],                                   // live output in the terminal
    ['html', { open: 'never' }],                // playwright-report folder
    ['junit', { outputFile: 'results.xml' }],   // for Jenkins / Bitbucket
  ],

  // ---------- ONCE PER RUN ----------
  // globalSetup: './global-setup.js',     // e.g. seed data before everything
  // globalTeardown: './global-teardown.js',

  // ---------- SETTINGS FOR EVERY TEST ----------
  use: {
    baseURL: process.env.BASE_URL, // lets tests say page.goto('/login')
    headless: process.env.HEADLESS !== 'FALSE',               // show the browser (default is true)
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,          // self-signed certs in test envs

    actionTimeout: 10_000,            // max wait for one click / fill
    navigationTimeout: 15_000,        // max wait for page.goto

    trace: 'on',       // 'off' | 'on' | 'on-first-retry' | 'retain-on-failure'
    screenshot: 'on',    // 'off' | 'on' | 'only-on-failure'
    video: {
      mode: 'on',
      size: { width: 1920, height: 1080 },
      show: {
        actions: {
          position: 'top-right', // 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right'
          duration: 300,         // Duration in ms (default: 500)
          style: { title: 'font-size: 20px' },  // Font size in pixels
        },
      },
    },
    viewport: { width: 1920, height: 1080 },       // 'off' | 'on' | 'retain-on-failure' | 'on-first-retry'

    locale: 'en-CA',
    timezoneId: 'America/Toronto',
    colorScheme: 'light',             // or 'dark'
    // geolocation: { latitude: 43.65, longitude: -79.38 },
    // permissions: ['geolocation'],

    // storageState: 'auth/user.json', // reuse a saved login (topic 8)
    // extraHTTPHeaders: { 'x-test-run': 'true' },
    testIdAttribute: 'data-testid',    // what getByTestId looks for

    launchOptions: {
      slowMo: 300,                       // ms pause between actions, handy for watching
    },
  },

  // ---------- BROWSERS AND DEVICES ----------
  // Each project = one full run of your tests with these settings.
  projects: [
    // { name: 'setup', testMatch: /.*\.setup\.js/ },  // login once (topic 8)

    { name: 'chromium', use: { ...devices['Desktop Chrome'],  viewport: { width: 1920, height: 1080 } } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'],  viewport: { width: 1920, height: 1080 } } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'],  viewport: { width: 1920, height: 1080 } } },

    // Mobile: screen size, touch, user agent, all faked for you
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },

    // Real installed browsers instead of the bundled ones
    // { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    // { name: 'edge',   use: { ...devices['Desktop Edge'],   channel: 'msedge' } },

    // A project that waits for setup to finish first:
    // { name: 'logged-in', use: { storageState: 'auth/user.json' }, dependencies: ['setup'] },
  ],

  // ---------- START YOUR APP BEFORE TESTS ----------
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});