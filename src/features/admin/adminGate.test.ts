import { describe, expect, it } from "vitest";

import { getAdminGateRedirect, isAdminPath, isPreviewPath, safeNextPath } from "./adminGate";

describe("getAdminGateRedirect", () => {
  it("sends /admin to the project list", () => {
    expect(getAdminGateRedirect("/admin", false)).toBe("/admin/projects");
    expect(getAdminGateRedirect("/admin/", true)).toBe("/admin/projects");
  });

  it("sends a visitor without a session to the sign-in page", () => {
    expect(getAdminGateRedirect("/admin/projects/abc", false)).toBe(
      "/admin/login?next=%2Fadmin%2Fprojects%2Fabc",
    );
  });

  it("never redirects the sign-in page", () => {
    expect(getAdminGateRedirect("/admin/login", false)).toBeNull();
  });

  it("lets a visitor with a session through", () => {
    expect(getAdminGateRedirect("/admin/projects", true)).toBeNull();
  });

  it("guards preview pages too", () => {
    expect(getAdminGateRedirect("/en/preview/projects/abc", false)).toBe(
      "/admin/login?next=%2Fen%2Fpreview%2Fprojects%2Fabc",
    );
  });

  it("leaves the public site alone", () => {
    expect(getAdminGateRedirect("/en/projects", false)).toBeNull();
    expect(getAdminGateRedirect("/administrator", false)).toBeNull();
  });
});

describe("isAdminPath and isPreviewPath", () => {
  it("knows the admin and preview addresses", () => {
    expect(isAdminPath("/admin")).toBe(true);
    expect(isAdminPath("/admin/projects")).toBe(true);
    expect(isAdminPath("/administrator")).toBe(false);
    expect(isPreviewPath("/tr/preview/projects/abc")).toBe(true);
    expect(isPreviewPath("/de/preview/projects/abc")).toBe(false);
    expect(isPreviewPath("/tr/projeler")).toBe(false);
  });
});

describe("safeNextPath", () => {
  it("keeps admin and preview paths", () => {
    expect(safeNextPath("/admin/projects/abc")).toBe("/admin/projects/abc");
    expect(safeNextPath("/tr/preview/projects/abc")).toBe("/tr/preview/projects/abc");
  });

  it("refuses anything that could leave the site or the panel", () => {
    for (const value of [
      "//evil.com",
      "/\\evil.com",
      "/admin//evil.com",
      "/admin/\\evil.com",
      "https://evil.com",
      "javascript:alert(1)",
      "/blog",
      "",
      null,
      undefined,
    ]) {
      expect(safeNextPath(value)).toBe("/admin/projects");
    }
  });
});
