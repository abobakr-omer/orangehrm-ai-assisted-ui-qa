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

// One folder per test run: runs/<RUN_ID>/. The id is fixed once in the main process and
// inherited by the worker processes, so every part of a run writes to the same folder.
// Set RUN_ID yourself (CI does) or let it default to a local timestamp.
if (!process.env.RUN_ID) {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  process.env.RUN_ID = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}
const runDir = path.join(projectRoot, 'runs', process.env.RUN_ID);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  // One retry on CI only: the public demo is shared and occasionally slow.
  retries: process.env.CI ? 1 : 0,
  outputDir: path.join(runDir, 'test-results'),
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(runDir, 'report'), open: 'never' }],
    ['json', { outputFile: path.join(runDir, 'results.json') }],
    ['./reporters/run-record-reporter.ts', { runDir, baseURL: ENV.baseURL }],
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
