import { describe, expect, it } from "vitest";

import { slugify } from "./slugify";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

describe("slugify", () => {
  it.each([
    ["Görev Takibi", "gorev-takibi"],
    ["İstanbul Şubesi", "istanbul-subesi"],
    ["IŞIK ÇAĞI", "isik-cagi"],
    ["  C# ve .NET -- 2025!  ", "c-ve-net-2025"],
    ["!!!", ""],
  ])("turns %j into %j", (title, slug) => {
    expect(slugify(title)).toBe(slug);
  });

  it("stops at 200 characters without a trailing dash", () => {
    const slug = slugify(`${"a".repeat(199)} ${"b".repeat(50)}`);

    expect(slug.length).toBeLessThanOrEqual(200);
    expect(slug.endsWith("-")).toBe(false);
  });

  it("always matches the API's slug pattern or is empty", () => {
    const titles = ["Ödeme & Fatura — 2.0", "ÇĞİÖŞÜ çğıöşü", "a--b", "-x-", "Ürün 3 / Mobil"];

    for (const title of titles) {
      const slug = slugify(title);
      expect(slug === "" || SLUG_PATTERN.test(slug)).toBe(true);
    }
  });
});
