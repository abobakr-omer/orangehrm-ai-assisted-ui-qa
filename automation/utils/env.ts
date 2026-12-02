// Central place for environment-specific values.
// Values come from environment variables (or a local .env file, loaded in playwright.config.ts).
// The defaults are the PUBLIC OrangeHRM demo values published on the demo's own login page,
// so the suite runs out of the box. Override them in .env for any other environment.
export const ENV = {
  baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  adminUsername: process.env.ORANGEHRM_USERNAME ?? 'Admin',
  adminPassword: process.env.ORANGEHRM_PASSWORD ?? 'admin123',
};
