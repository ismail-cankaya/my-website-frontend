import { expect, test } from "@playwright/test";

test.describe("projects", () => {
  test("the list links to a project, and the project to the next one", async ({ page }) => {
    await page.goto("/tr/projeler");

    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(4);
    await page.getByRole("link", { name: /Görev Takibi/ }).click();

    await expect(page).toHaveURL(/\/tr\/projeler\/gorev-takibi$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Görev Takibi");

    await page.getByRole("navigation", { name: "Sonraki proje" }).getByRole("link").click();
    await expect(page).toHaveURL(/\/tr\/projeler\/saha-ekibi$/);
  });

  test("the language switch opens the same project with its English address", async ({ page }) => {
    await page.goto("/tr/projeler/gorev-takibi");

    await page.getByRole("link", { name: "English" }).click();

    await expect(page).toHaveURL(/\/en\/projects\/task-tracker$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Task Tracker");
  });

  test("a slug from the other language redirects with a real status code", async ({ request }) => {
    const response = await request.get("/en/projects/gorev-takibi", { maxRedirects: 0 });

    expect(response.status()).toBe(307);
    expect(response.headers().location).toMatch(/\/en\/projects\/task-tracker$/);
  });

  test("the address uses the language's own words", async ({ page }) => {
    await page.goto("/tr/projects");

    await expect(page).toHaveURL(/\/tr\/projeler$/);
  });

  test("search engines learn both language versions", async ({ page }) => {
    await page.goto("/tr/projeler/gorev-takibi");

    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      "href",
      /\/en\/projects\/task-tracker$/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/tr\/projeler\/gorev-takibi$/,
    );
  });

  test("an unknown project shows the 404 page and is kept out of search results", async ({
    page,
  }) => {
    await page.goto("/tr/projeler/olmayan-proje");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Aradığınız sayfa bulunamadı.",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });
});
