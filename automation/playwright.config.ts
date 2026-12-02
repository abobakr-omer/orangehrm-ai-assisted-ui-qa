import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const projectRoot = path.resolve(__dirname, '..');

// Load a local .env file if present (no extra dependency needed on Node 20.12+).
const envFile = path.join(projectRoot, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

// Imported after .env is loaded so ENV sees the overrides.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ENV } = require('./utils/env');

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  // One retry on CI only: the public demo is shared and occasionally slow.
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(projectRoot, 'playwright-report'), open: 'never' }],
    ['json', { outputFile: path.join(projectRoot, 'artifacts/05-automation/results.json') }],
  ],
  use: {
    baseURL: ENV.baseURL,
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
