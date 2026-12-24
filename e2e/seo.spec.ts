import { expect, test } from "@playwright/test";

test.describe("search engines and link previews", () => {
  test("robots.txt closes the panel and names the sitemap", async ({ request }) => {
    const text = await (await request.get("/robots.txt")).text();

    expect(text).toContain("Disallow: /admin");
    expect(text).toContain("Allow: /api/v1/media/");
    expect(text).toMatch(/Sitemap: http.+\/sitemap\.xml/);
  });

  test("the sitemap lists both languages of every page, and every page opens", async ({
    request,
  }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const paths = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);

    expect(paths).toContain("/tr/hakkimda");
    expect(paths).toContain("/en/projects/task-tracker");
    expect(xml).toContain('hreflang="x-default"');
    for (const path of paths) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(200);
    }
  });

  test("an article describes itself", async ({ page }) => {
    await page.goto("/tr/blog/monolitten-servislere-gecis");

    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toMatch(/\/og\/tr\.png$/);
    const card = await page.request.get(new URL(image ?? "").pathname);
    expect(card.headers()["content-type"]).toBe("image/png");

    const data = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(data ?? "")).toMatchObject({
      "@type": "BlogPosting",
      datePublished: "2026-12-04",
    });
  });

  test("pages carry the security headers and hide the framework", async ({ request }) => {
    const headers = (await request.get("/tr")).headers();

    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-powered-by"]).toBeUndefined();
    // The language links are in the page, where the slugs are right.
    expect(headers["link"] ?? "").not.toContain("hreflang");
  });

  test("no page breaks its own security policy", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });

    for (const path of ["/tr", "/tr/projeler/gorev-takibi", "/tr/iletisim"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
    }
    expect(problems).toEqual([]);
  });
});
