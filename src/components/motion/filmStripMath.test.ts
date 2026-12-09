import { describe, expect, it } from "vitest";

import { getActiveIndex, getTileScrollTop } from "./filmStripMath";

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

describe("getTileScrollTop", () => {
  // A 900px screen, a section of 3420px starting at 1000px: 2520px of pinned scroll.
  // The column is 3600px tall, so it moves 1800px over those 2520px.
  const layout = {
    sectionTop: 1000,
    sectionHeight: 3420,
    viewportHeight: 900,
    columnHeight: 3600,
    tileHeight: 400,
  };

  it("scrolls so that the tile's middle meets the screen's middle", () => {
    // Tile middle at 1600 + 200 = 1800; it must move up 1800 - 450 = 1350px of column,
    // that is 1350 / 1800 = 75% of the pinned scroll: 1000 + 0.75 * 2520.
    expect(getTileScrollTop({ ...layout, tileTop: 1600 })).toBe(2890);
  });

  it("stays at the section's start for a tile that is already on screen", () => {
    expect(getTileScrollTop({ ...layout, tileTop: 0 })).toBe(1000);
  });

  it("never scrolls past the section's end", () => {
    expect(getTileScrollTop({ ...layout, tileTop: 3200 })).toBe(1000 + 2520);
  });
});
