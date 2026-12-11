import { describe, expect, it } from "vitest";

import { isSameContent, suggestSlug } from "./draftForm";
import { emptyProjectContent } from "./projectDraft";
import { addMetric, updateTranslation } from "./projectForm";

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
