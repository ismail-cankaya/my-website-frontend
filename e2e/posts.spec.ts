import { expect, test } from "@playwright/test";

test.describe("blog and news", () => {
  test("the blog list leads to an article on the sand theme", async ({ page }) => {
    await page.goto("/tr/blog");

    await expect(page.locator("[data-theme='navy']")).toBeVisible();
    await page.getByRole("link", { name: /Monolitten servislere/ }).click();

    await expect(page).toHaveURL(/\/tr\/blog\/monolitten-servislere-gecis$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Monolitten servislere geçişte öğrendiklerimiz",
    );
    await expect(page.locator("[data-theme='sand']")).toBeVisible();
  });

  test("the news list only shows news", async ({ page }) => {
    await page.goto("/en/news");

    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "The new Field Crew release is live",
      "Report Hub is now available",
    ]);
  });

  test("an article shows its date, reading time, body and other posts", async ({ page }) => {
    await page.goto("/en/blog/from-monolith-to-modules");

    await expect(page.locator("header time")).toHaveText("December 4, 2026");
    await expect(page.getByText(/min read/)).toBeVisible();
    await expect(page.locator("article pre")).toContainText("findMany");
    await expect(page.getByRole("list", { name: "Tags" })).toContainText("Architecture");
    await expect(page.getByRole("heading", { level: 2, name: "More posts" })).toBeVisible();
  });

  test("the language switch opens the same article with its English address", async ({ page }) => {
    await page.goto("/tr/haberler/saha-ekibi-yeni-surum");

    await page.getByRole("link", { name: "English" }).click();

    await expect(page).toHaveURL(/\/en\/news\/field-crew-new-release$/);
  });

  test("wrong addresses redirect with a real status code", async ({ request }) => {
    const otherLanguage = await request.get("/en/blog/monolitten-servislere-gecis", {
      maxRedirects: 0,
    });
    expect(otherLanguage.status()).toBe(307);
    expect(otherLanguage.headers().location).toMatch(/\/en\/blog\/from-monolith-to-modules$/);

    const otherType = await request.get("/tr/blog/saha-ekibi-yeni-surum", { maxRedirects: 0 });
    expect(otherType.status()).toBe(307);
    expect(otherType.headers().location).toMatch(/\/tr\/haberler\/saha-ekibi-yeni-surum$/);
  });

  test("search engines learn both language versions", async ({ page }) => {
    await page.goto("/tr/blog/monolitten-servislere-gecis");

    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      "href",
      /\/en\/blog\/from-monolith-to-modules$/,
    );
  });

  test("an unknown article shows the 404 page on the sand theme", async ({ page }) => {
    await page.goto("/tr/blog/olmayan-yazi");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Aradığınız sayfa bulunamadı.",
    );
    await expect(page.locator("[data-theme='sand']")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });
});
