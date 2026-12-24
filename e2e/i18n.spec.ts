import { expect, test } from "@playwright/test";

test.describe("language routing", () => {
  test("a Turkish browser opening / lands on /tr", async ({ browser }) => {
    const context = await browser.newContext({ locale: "tr-TR" });
    const page = await context.newPage();

    await page.goto("/");

    await expect(page).toHaveURL(/\/tr$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await context.close();
  });

  test("an English browser opening / lands on /en", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();

    await page.goto("/");

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("I turn ideas");
    await context.close();
  });

  test("the language switch keeps the same page", async ({ page }) => {
    await page.goto("/tr/olmayan-sayfa");

    await page.getByRole("link", { name: "English" }).click();

    await expect(page).toHaveURL(/\/en\/olmayan-sayfa$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("an unknown address answers 404 with the site's own page", async ({ page }) => {
    const response = await page.goto("/tr/olmayan-sayfa");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Aradığınız sayfa bulunamadı.",
    );
    await expect(page.getByRole("banner")).toBeVisible();
  });
});
