import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("shows every section in order", async ({ page }) => {
    await page.goto("/tr");

    const headings = page.getByRole("heading", { level: 2 });
    await expect(headings).toHaveText([
      "Ekiplerin bütün işi tek ekranda.",
      "Bir fikirden canlı ürüne",
      "Projeler",
      "Birlikte bir şey inşa edelim.",
    ]);
  });

  test("lists three featured projects that lead to their pages", async ({ page }) => {
    await page.goto("/tr");

    const featured = page.getByRole("list", { name: "Projeler" });
    await expect(featured.getByRole("link")).toHaveCount(3);

    await featured.getByRole("link").first().click();
    await expect(page).toHaveURL(/\/tr\/projeler\/gorev-takibi$/);
  });

  test("numbers end on their final value", async ({ page }) => {
    await page.goto("/tr");

    const stats = page.getByRole("region", { name: "Rakamlarla biz" });
    await stats.scrollIntoViewIfNeeded();

    await expect(stats.locator("[aria-hidden='true']").last()).toHaveText("%99,9");
  });

  test("nothing sticks out sideways on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "horizontal overflow is a small-screen problem");

    for (const path of ["/tr", "/tr/projeler", "/tr/projeler/gorev-takibi"]) {
      await page.goto(path);
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const viewportWidth = page.viewportSize()?.width ?? 0;

      expect(scrollWidth, path).toBeLessThanOrEqual(viewportWidth);
    }
  });
});
