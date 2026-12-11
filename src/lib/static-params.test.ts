import { describe, expect, it } from "vitest";

import { PLACEHOLDER_SLUG, toSlugParams } from "./static-params";

describe("toSlugParams", () => {
  it("lists every slug once", () => {
    expect(toSlugParams(["a", "b", "a"])).toEqual([{ slug: "a" }, { slug: "b" }]);
  });

  it("keeps one placeholder when there is no slug yet", () => {
    expect(toSlugParams([])).toEqual([{ slug: PLACEHOLDER_SLUG }]);
  });
});
