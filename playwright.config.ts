import { defineConfig, devices } from '@playwright/test';

/**
 * Optional UI tests. They run against the site Herd serves locally.
 * Run: npm run test:e2e   (override the URL with E2E_BASE_URL=...)
 */
export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    retries: 0,
    reporter: 'list',
    use: {
        baseURL: process.env.E2E_BASE_URL ?? 'https://cubicapp.test',
        ignoreHTTPSErrors: true,
        trace: 'retain-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
