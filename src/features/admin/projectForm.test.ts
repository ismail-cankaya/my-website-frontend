import { describe, expect, it } from "vitest";

import { emptyProjectContent } from "./projectDraft";
import {
  addMetric,
  isSameContent,
  moveMetric,
  removeMetric,
  suggestSlug,
  updateTranslation,
} from "./projectForm";

describe("suggestSlug", () => {
  it("follows the title while the address is empty", () => {
    expect(suggestSlug({ previousTitle: "", title: "Görev", slug: "" })).toBe("gorev");
  });

  it("follows the title while the address still comes from the old title", () => {
    expect(suggestSlug({ previousTitle: "Görev", title: "Görev Takibi", slug: "gorev" })).toBe(
      "gorev-takibi",
    );
  });

  it("keeps an address the admin changed by hand", () => {
    expect(suggestSlug({ previousTitle: "Görev", title: "Görev Takibi", slug: "ozel-adres" })).toBe(
      "ozel-adres",
    );
  });
});

describe("updateTranslation", () => {
  it("suggests the address when the title changes", () => {
    const content = updateTranslation(emptyProjectContent(), "tr", "title", "Görev Takibi");

    expect(content.translations.tr.slug).toBe("gorev-takibi");
    expect(content.translations.en.slug).toBe("");
  });

  it("leaves the address alone when another field changes", () => {
    const content = updateTranslation(emptyProjectContent(), "tr", "summary", "Kısa özet");

    expect(content.translations.tr.summary).toBe("Kısa özet");
    expect(content.translations.tr.slug).toBe("");
  });

  it("does not change the content it was given", () => {
    const original = emptyProjectContent();
    updateTranslation(original, "tr", "title", "Görev");

    expect(original.translations.tr.title).toBe("");
  });
});

describe("metrics", () => {
  it("adds an empty metric, up to six", () => {
    let content = emptyProjectContent();
    for (let index = 0; index < 8; index++) content = addMetric(content);

    expect(content.metrics).toHaveLength(6);
    expect(content.metrics[0]).toEqual({
      value: null,
      format: "number",
      decimals: null,
      label: { tr: "", en: "" },
    });
  });

  it("removes and moves metrics", () => {
    let content = addMetric(addMetric(addMetric(emptyProjectContent())));
    content = {
      ...content,
      metrics: content.metrics.map((metric, index) => ({ ...metric, value: index })),
    };

    expect(moveMetric(content, 0, 1).metrics.map((metric) => metric.value)).toEqual([1, 0, 2]);
    expect(removeMetric(content, 1).metrics.map((metric) => metric.value)).toEqual([0, 2]);
  });

  it("does nothing when a metric cannot move further", () => {
    const content = addMetric(addMetric(emptyProjectContent()));

    expect(moveMetric(content, 0, -1)).toBe(content);
    expect(moveMetric(content, 1, 1)).toBe(content);
  });
});

describe("isSameContent", () => {
  it("compares the content, not the object", () => {
    expect(isSameContent(emptyProjectContent(), emptyProjectContent())).toBe(true);
    expect(
      isSameContent(
        emptyProjectContent(),
        updateTranslation(emptyProjectContent(), "en", "role", "Lead"),
      ),
    ).toBe(false);
    expect(isSameContent(emptyProjectContent(), addMetric(emptyProjectContent()))).toBe(false);
  });

  it("ignores the order of keys (the API may send them in another order)", () => {
    const content = emptyProjectContent();
    const { year, ...rest } = content;
    const { slug, ...trRest } = content.translations.tr;
    const reordered = {
      ...rest,
      year,
      translations: { ...content.translations, tr: { ...trRest, slug } },
    };

    expect(isSameContent(content, reordered)).toBe(true);
  });
});
