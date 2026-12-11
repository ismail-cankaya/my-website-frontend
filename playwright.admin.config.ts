import { defineConfig, devices } from "@playwright/test";

// End-to-end tests of the admin panel against the real API and a real database
// (my_website_e2e). Needs the backend repository next to this one, its .env.e2e
// and PostgreSQL running (`npm run db:up` there). See README.md.

const FRONTEND_PORT = 3200;
const API_PORT = 4100;
export const API_URL = `http://127.0.0.1:${API_PORT}`;
const BASE_URL = `http://127.0.0.1:${FRONTEND_PORT}`;

export default defineConfig({
  testDir: "./e2e/admin",
  // Every test changes the same database: one at a time, in order.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: BASE_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  // Started one after the other: the build reads the site's content from the API.
  webServer: [
    {
      // Empties and seeds the database, opens the test admin, starts the API.
      command: "npm --prefix ../my-website-backend run e2e:serve",
      url: `${API_URL}/api/v1/health`,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      // The production build, talking to the test API through the /api/v1 rewrite.
      // No --hostname 127.0.0.1: with it, the language proxy's rewrite goes to
      // localhost and every localized address (/tr/projeler) redirects to itself.
      command: `npm run build && npm run start -- --port ${FRONTEND_PORT}`,
      url: BASE_URL,
      env: { API_URL },
      reuseExistingServer: false,
      timeout: 300_000,
    },
  ],
});
