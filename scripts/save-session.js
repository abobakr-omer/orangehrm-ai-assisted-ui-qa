// Logs in once with the credentials from .env (or the public demo defaults) and saves the browser
// session to .auth/session.json (gitignored). An AI-driven browser (Playwright MCP) can then start
// already logged in, so a password is never typed through an AI tool call.
//   npm run auth:session
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const root = path.join(__dirname, '..');
const envFile = path.join(root, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const baseURL = process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com';
const username = process.env.ORANGEHRM_USERNAME ?? 'Admin';
const password = process.env.ORANGEHRM_PASSWORD ?? 'admin123';
const out = path.join(root, '.auth', 'session.json');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${baseURL}/web/index.php/auth/login`);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/\/dashboard\/index/, { timeout: 30000 });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.context().storageState({ path: out });
  await browser.close();
  console.log(`Session saved to ${path.relative(root, out)} (gitignored). Sessions expire; rerun when the AI browser lands on the login page.`);
})().catch(err => {
  console.error('Could not save a session:', err.message);
  process.exit(1);
});
