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

  test("numbers and highlighted words are shown in full right away", async ({ page }) => {
    await page.goto("/tr");

    const stats = page.getByRole("region", { name: "Rakamlarla biz" });
    await expect(stats.locator("[aria-hidden='true']").last()).toHaveText("%99,9");

    const statement = page.getByText("Karmaşık problemleri sade ürünlere");
    await expect(statement).toHaveCSS("opacity", "1");
  });

  test("the film strip is not pinned and shows each project once", async ({ page }) => {
    await page.goto("/tr");

    const strip = page.getByRole("list", { name: "Geliştirdiğimiz projeler" });
    const section = page.locator("section").filter({ has: strip });

    // Pinned, the section is 380vh tall; unpinned, it is only as tall as its content.
    const sectionHeight = await section.evaluate(
      (element) => element.getBoundingClientRect().height,
    );
    const viewportHeight = page.viewportSize()?.height ?? 0;
    expect(sectionHeight).toBeLessThan(viewportHeight * 3);

    await expect(section.locator("ul[inert]").first()).toBeHidden();
  });

  test("nothing moved by JavaScript stays hidden or shifted", async ({ page }) => {
    for (const path of [
      "/tr",
      "/tr/projeler/gorev-takibi",
      "/tr/blog/monolitten-servislere-gecis",
      "/tr/hakkimizda",
    ]) {
      await page.goto(path);

      // The server renders the same markup for everyone (it cannot know the preference);
      // the data-motion rule in globals.css must put every element in its final place.
      const misplaced = await page
        .locator("[data-motion]")
        .evaluateAll(
          (elements) =>
            elements
              .map((element) => getComputedStyle(element))
              .filter((style) => style.opacity !== "1" || style.transform !== "none").length,
        );

      expect(misplaced, path).toBe(0);
    }
  });
});
