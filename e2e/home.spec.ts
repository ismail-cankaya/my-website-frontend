import { expect, test } from "@playwright/test";

import { clickWhenSettled } from "./helpers";

test.describe("home page", () => {
  test("shows every section in order", async ({ page }) => {
    await page.goto("/tr");

    const headings = page.getByRole("heading", { level: 2 });
    await expect(headings).toHaveText([
      "Ekiplerin bütün işi tek ekranda.",
      "Bir fikirden canlı ürüne",
      "Projeler",
      "Son yazılar",
      "Birlikte bir şey inşa edelim.",
    ]);
  });

  test("the film strip shows every project once, each leading to its page", async ({ page }) => {
    await page.goto("/tr");

    // The repeated copies are inert, so only the four real tiles count as links.
    const strip = page.getByRole("list", { name: "Geliştirdiğimiz projeler" });
    await expect(strip.getByRole("link")).toHaveCount(4);
    await expect(strip.getByRole("link").first()).toHaveAttribute(
      "href",
      "/tr/projeler/gorev-takibi",
    );
  });

  test("the film strip columns flow in opposite directions", async ({ page, isMobile }) => {
    test.skip(isMobile, "on phones the tiles sit still in a grid");
    await page.goto("/tr");

    const strip = page.getByRole("list", { name: "Geliştirdiğimiz projeler" });
    const section = page.locator("section").filter({ has: strip });
    const columnOffsets = () =>
      section
        .locator("[data-motion]:has(ul)")
        .evaluateAll((columns) =>
          columns.map((column) => new DOMMatrix(getComputedStyle(column).transform).m42),
        );

    const top = await section.evaluate(
      (element) => element.getBoundingClientRect().top + window.scrollY,
    );
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + 200);
    await expect.poll(columnOffsets).not.toEqual([0, 0]);
    const before = await columnOffsets();

    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + 1200);
    await expect.poll(async () => (await columnOffsets())[0]).toBeLessThan(before[0]);
    const after = await columnOffsets();

    // Left column moves up (offset decreases), right column moves down (offset increases).
    expect(after[1]).toBeGreaterThan(before[1]);
  });

  test("a tile reached with the keyboard is shown without breaking the pinned screen", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "on phones the tiles sit still in a grid");
    await page.goto("/tr");

    const strip = page.getByRole("list", { name: "Geliştirdiğimiz projeler" });
    const tiles = strip.getByRole("link");
    const pin = page.locator("section").filter({ has: strip }).locator("[data-pin]");

    for (const index of [0, 1, 2, 3]) {
      await tiles.nth(index).focus();

      // The pinned screen must never scroll inside itself: the text would slide away.
      expect(await pin.evaluate((element) => element.scrollTop)).toBe(0);
      // The page scrolls to the point where the focused tile is on screen.
      await expect(tiles.nth(index)).toBeInViewport();
    }
  });

  test("lists three featured projects that lead to their pages", async ({ page }) => {
    await page.goto("/tr");

    const featured = page.getByRole("list", { name: "Projeler", exact: true });
    await expect(featured.getByRole("link")).toHaveCount(3);

    await clickWhenSettled(featured.getByRole("link").first());
    await expect(page).toHaveURL(/\/tr\/projeler\/gorev-takibi$/);
  });

  test("lists the latest posts, blog and news mixed", async ({ page }) => {
    await page.goto("/tr");

    const latest = page.getByRole("list", { name: "Son yazılar" });
    await expect(latest.getByRole("link")).toHaveCount(3);
    await expect(latest).toContainText("Haber");

    await clickWhenSettled(latest.getByRole("link").first());
    await expect(page).toHaveURL(/\/tr\/blog\/monolitten-servislere-gecis$/);
  });

  test("numbers end on their final value", async ({ page }) => {
    await page.goto("/tr");

    const stats = page.getByRole("region", { name: "Rakamlarla biz" });
    await stats.scrollIntoViewIfNeeded();

    await expect(stats.locator("[aria-hidden='true']").last()).toHaveText("%99,9");
  });

  test("nothing sticks out sideways on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "horizontal overflow is a small-screen problem");

    for (const path of [
      "/tr",
      "/tr/projeler",
      "/tr/projeler/gorev-takibi",
      "/tr/blog",
      "/tr/blog/monolitten-servislere-gecis",
      "/tr/hakkimizda",
      "/tr/iletisim",
    ]) {
      await page.goto(path);
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const viewportWidth = page.viewportSize()?.width ?? 0;

      expect(scrollWidth, path).toBeLessThanOrEqual(viewportWidth);
    }
  });
});
