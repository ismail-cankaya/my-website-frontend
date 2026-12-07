import { expect, test } from "@playwright/test";

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the headline is fully visible at once, without animation", async ({ page }) => {
    await page.goto("/tr");

    const firstLine = page.getByRole("heading", { level: 1 }).locator("span span").first();
    await expect(firstLine).toBeVisible();

    // Read the transform immediately: with motion reduced there is nothing left to animate.
    const transform = await firstLine.evaluate((element) => getComputedStyle(element).transform);
    expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(transform);
  });
});
