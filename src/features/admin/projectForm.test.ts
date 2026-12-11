import { describe, expect, it } from "vitest";

import { emptyProjectContent } from "./projectDraft";
import { addMetric, moveMetric, removeMetric, updateTranslation } from "./projectForm";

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
