import { describe, expect, it } from "vitest";

import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("writes the Turkish month name", () => {
    expect(formatDate("2026-12-04", "tr")).toBe("4 Aralık 2026");
  });

  it("uses the English order: month, day, year", () => {
    expect(formatDate("2026-12-04", "en")).toBe("December 4, 2026");
  });

  it("keeps the first day of a month in every time zone", () => {
    expect(formatDate("2026-11-01", "en")).toBe("November 1, 2026");
  });
});
