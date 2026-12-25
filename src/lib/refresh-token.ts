import { timingSafeEqual } from "node:crypto";

/**
 * Does this request come from our own start script (scripts/start-live.mjs)?
 * The script makes up a new token each time the site starts. Without one
 * (local development, tests) nobody may ask.
 */
export function hasRefreshToken(request: Request): boolean {
  const expected = process.env.SITE_REFRESH_TOKEN;
  if (!expected) return false;

  const expectedHeader = Buffer.from(`Bearer ${expected}`);
  const givenHeader = Buffer.from(request.headers.get("Authorization") ?? "");

  return (
    givenHeader.length === expectedHeader.length && timingSafeEqual(givenHeader, expectedHeader)
  );
}
