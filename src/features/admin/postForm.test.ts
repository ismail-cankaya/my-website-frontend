import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { emptyPostContent } from "./postDraft";
import { updatePostTranslation } from "./postForm";

describe("updatePostTranslation", () => {
  it("suggests the address in the same language when the title changes", () => {
    const content = updatePostTranslation(emptyPostContent("blog"), "tr", {
      title: "Sürüm Notları",
    });

    expect(content.translations.tr.slug).toBe("surum-notlari");
    expect(content.translations.en.slug).toBe("");
  });

  it("keeps an address written by hand", () => {
    const withSlug = updatePostTranslation(emptyPostContent("news"), "en", { slug: "launch" });
    const content = updatePostTranslation(withSlug, "en", { title: "We launched" });

    expect(content.translations.en.slug).toBe("launch");
  });

  it("changes tags and the body without touching the address", () => {
    const content = updatePostTranslation(emptyPostContent("blog"), "tr", {
      tags: ["Mühendislik"],
      body: { type: "doc", content: [] },
    });

    expect(content.translations.tr).toMatchObject({ tags: ["Mühendislik"], slug: "" });
    expect(content.translations.tr.body.content).toEqual([]);
  });

  it("returns a new content and leaves the given one as it was", () => {
    const original = emptyPostContent("blog");
    const content = updatePostTranslation(original, "tr", { author: "Ekip" });

    expect(content).not.toBe(original);
    expect(original.translations.tr.author).toBe(siteConfig.name);
  });
});
