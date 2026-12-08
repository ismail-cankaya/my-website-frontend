import { describe, expect, it } from "vitest";

import { formatMetric } from "./formatMetric";

describe("formatMetric", () => {
  it("writes percentages the Turkish way", () => {
    expect(formatMetric(99.9, { locale: "tr", format: "percent", decimals: 1 })).toBe("%99,9");
  });

  it("writes percentages the English way", () => {
    expect(formatMetric(99.9, { locale: "en", format: "percent", decimals: 1 })).toBe("99.9%");
  });

  it("uses the local thousands separator", () => {
    expect(formatMetric(1200, { locale: "tr" })).toBe("1.200");
    expect(formatMetric(1200, { locale: "en" })).toBe("1,200");
  });

  it("adds × to multipliers", () => {
    expect(formatMetric(3, { locale: "tr", format: "multiplier" })).toBe("3×");
  });

  it("rounds while counting up", () => {
    expect(formatMetric(47.6, { locale: "en" })).toBe("48");
  });
});
