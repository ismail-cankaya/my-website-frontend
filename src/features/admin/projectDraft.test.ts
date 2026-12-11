import { describe, expect, it } from "vitest";

import { emptyProjectContent } from "./projectDraft";

describe("emptyProjectContent", () => {
  it("starts a project with empty texts in both languages", () => {
    const content = emptyProjectContent();

    for (const locale of ["tr", "en"] as const) {
      const translation = content.translations[locale];
      expect(Object.keys(translation)).toHaveLength(10);
      expect(Object.values(translation).every((text) => text === "")).toBe(true);
    }
  });

  it("leaves the year and drawing unset and the lists empty", () => {
    expect(emptyProjectContent()).toMatchObject({
      year: null,
      visual: null,
      technologies: [],
      metrics: [],
      isFeatured: false,
    });
  });

  it("gives every call its own object", () => {
    const first = emptyProjectContent();
    first.technologies.push("Next.js");

    expect(emptyProjectContent().technologies).toEqual([]);
  });
});
