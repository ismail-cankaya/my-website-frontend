import { afterEach, describe, expect, it, vi } from "vitest";

import { hasRefreshToken } from "./refresh-token";

function requestWith(authorization?: string): Request {
  return new Request("http://localhost/api/refresh", {
    method: "POST",
    headers: authorization ? { Authorization: authorization } : {},
  });
}

describe("hasRefreshToken", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("accepts only the token the site was started with", () => {
    vi.stubEnv("SITE_REFRESH_TOKEN", "secret");

    expect(hasRefreshToken(requestWith("Bearer secret"))).toBe(true);
    expect(hasRefreshToken(requestWith("Bearer secreT"))).toBe(false);
    expect(hasRefreshToken(requestWith("Bearer secret-and-more"))).toBe(false);
    expect(hasRefreshToken(requestWith())).toBe(false);
  });

  it("refuses everyone when the site was started without a token", () => {
    vi.stubEnv("SITE_REFRESH_TOKEN", "");

    expect(hasRefreshToken(requestWith("Bearer "))).toBe(false);
    expect(hasRefreshToken(requestWith("Bearer undefined"))).toBe(false);
  });
});
