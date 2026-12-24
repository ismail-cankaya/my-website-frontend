import { describe, expect, it, vi } from "vitest";

import { buildPageMetadata } from "./pageMetadata";

vi.mock("@/lib/i18n/navigation", () => ({
  getPathname: ({ locale, href }: { locale: string; href: string }) => `/${locale}${href}`,
}));

type PageInput = Parameters<typeof buildPageMetadata>[0];

const PAGE: PageInput = { locale: "tr", description: "Açıklama", hrefFor: () => "/about" };

describe("buildPageMetadata", () => {
  it("names both languages and the default for every other visitor", () => {
    expect(buildPageMetadata(PAGE).alternates).toEqual({
      canonical: "/tr/about",
      languages: { tr: "/tr/about", en: "/en/about", "x-default": "/tr/about" },
    });
  });

  it("shows the site's card, or the page's own picture", () => {
    const image = { id: "abc", width: 1600, height: 900 };

    expect(buildPageMetadata(PAGE).openGraph).toMatchObject({
      type: "website",
      locale: "tr_TR",
      images: [{ url: "/og/tr.png" }],
    });
    expect(buildPageMetadata({ ...PAGE, image }).openGraph).toMatchObject({
      images: [{ url: "/api/v1/media/abc.webp", width: 1600 }],
    });
  });

  it("marks an article with its date", () => {
    const metadata = buildPageMetadata({ ...PAGE, title: "Yazı", publishedAt: "2026-12-04" });

    expect(metadata.title).toBe("Yazı");
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: "2026-12-04" });
  });
});
