import { describe, expect, it } from "vitest";

import { getActiveIndex } from "./filmStripMath";

describe("getActiveIndex", () => {
  it("starts at the first item", () => {
    expect(getActiveIndex(0, 4)).toBe(0);
  });

  it("gives every item an equal share of the scroll", () => {
    expect(getActiveIndex(0.24, 4)).toBe(0);
    expect(getActiveIndex(0.25, 4)).toBe(1);
    expect(getActiveIndex(0.6, 4)).toBe(2);
    expect(getActiveIndex(0.99, 4)).toBe(3);
  });

  it("stays on the last item at the very end", () => {
    expect(getActiveIndex(1, 4)).toBe(3);
  });

  it("keeps out-of-range progress inside the list", () => {
    expect(getActiveIndex(-0.2, 4)).toBe(0);
    expect(getActiveIndex(1.3, 4)).toBe(3);
  });

  it("returns 0 for an empty list", () => {
    expect(getActiveIndex(0.5, 0)).toBe(0);
  });
});
