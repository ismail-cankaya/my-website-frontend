/**
 * Starts the built site on the live server (Dockerfile), then empties its content
 * cache once. Without this, a container made from an older image would show the
 * content of the day the image was built: also posts taken down since.
 *
 * Run: node scripts/start-live.mjs   (needs `npm run build` and API_URL)
 */
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

const PORT = "3000";
const SITE_URL = `http://127.0.0.1:${PORT}`;
const RETRY_DELAY = 500;

// Known to this process and the site it starts, to nobody else.
const token = randomBytes(32).toString("hex");

const site = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", PORT], {
  stdio: "inherit",
  env: { ...process.env, SITE_REFRESH_TOKEN: token },
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => site.kill(signal));
}
site.on("exit", (code) => process.exit(code ?? 1));

async function waitUntilOk(url) {
  for (;;) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return;
    await wait(RETRY_DELAY);
  }
}

// The API first: with an empty cache and no API, pages could not be shown at all.
await waitUntilOk(`${process.env.API_URL}/api/v1/health`);
await waitUntilOk(`${SITE_URL}/robots.txt`);

const response = await fetch(`${SITE_URL}/api/refresh`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
});
console.warn(response.ok ? "Content cache emptied" : `Refresh failed: ${response.status}`);
