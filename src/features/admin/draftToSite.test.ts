import { describe, expect, it } from "vitest";

import { toPreviewProject } from "./draftToSite";
import { emptyProjectContent } from "./projectDraft";
import type { ProjectDraftContent } from "./types";

function content(): ProjectDraftContent {
  const base = emptyProjectContent();
  return {
    ...base,
    translations: {
      tr: { ...base.translations.tr, title: "Görev Takibi", slug: "gorev-takibi" },
      en: { ...base.translations.en, title: "Task Tracker", slug: "task-tracker" },
    },
    metrics: [
      { value: 40, format: "percent", decimals: null, label: { tr: "daha hızlı", en: "faster" } },
      { value: null, format: "number", decimals: 1, label: { tr: "yarım", en: "half" } },
      { value: 2.5, format: "multiplier", decimals: 1, label: { tr: "kat", en: "times" } },
    ],
  };
}

describe("toPreviewProject", () => {
  it("does not break on an empty draft", () => {
    const project = toPreviewProject({ id: "p1", content: emptyProjectContent(), locale: "tr" });

    expect(project.title).toBe("");
    expect(project.year).toBe(new Date().getFullYear());
    expect(project.visual).toBe("dashboard");
    expect(project.metrics).toEqual([]);
  });

  it("uses the chosen language and both slugs", () => {
    const project = toPreviewProject({ id: "p1", content: content(), locale: "en" });

    expect(project.title).toBe("Task Tracker");
    expect(project.slugs).toEqual({ tr: "gorev-takibi", en: "task-tracker" });
    expect(project.metrics.map((metric) => metric.label)).toEqual(["faster", "times"]);
  });

  it("drops metrics without a value and leaves out unset decimals", () => {
    const project = toPreviewProject({ id: "p1", content: content(), locale: "tr" });

    expect(project.metrics).toEqual([
      { value: 40, format: "percent", label: "daha hızlı" },
      { value: 2.5, format: "multiplier", decimals: 1, label: "kat" },
    ]);
  });
});
