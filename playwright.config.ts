import { defineConfig, devices } from "@playwright/test";

// End-to-end tests of the site against the real API and a real database
// (my_website_e2e, filled with the sample content). Needs the backend repository
// next to this one, its .env.e2e and PostgreSQL running (`npm run db:up` there).
// See README.md. The admin panel has its own: playwright.admin.config.ts.

const PORT = 3100;
const API_PORT = 4100;
const API_URL = `http://127.0.0.1:${API_PORT}`;
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  testIgnore: "admin/**",
  // The site only reads: tests may run side by side.
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: { baseURL: BASE_URL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Started one after the other: the build reads every page's content from the API.
  webServer: [
    {
      // Empties and seeds the database, opens the test admin, starts the API.
      command: "npm --prefix ../my-website-backend run e2e:serve",
      url: `${API_URL}/api/v1/health`,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      // Tests run against the production build, the closest thing to the live site.
      // No --hostname 127.0.0.1: with it, the language proxy's rewrite goes to
      // localhost and every localized address (/tr/projeler) redirects to itself.
      command: `npm run build && npm run start -- --port ${PORT}`,
      url: BASE_URL,
      env: { API_URL },
      reuseExistingServer: false,
      timeout: 300_000,
    },
  ],
});
