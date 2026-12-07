import { expect, test } from "@playwright/test";

test.describe("site layout", () => {
  test("marketing pages use the navy theme", async ({ page }) => {
    await page.goto("/tr");

    await expect(page.locator("[data-theme]")).toHaveAttribute("data-theme", "navy");
  });

  test("the skip link jumps to the main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard navigation is a desktop scenario");
    await page.goto("/tr");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "İçeriğe geç" });
    await expect(skipLink).toBeFocused();
    await skipLink.press("Enter");

    await expect(page).toHaveURL(/#main-content$/);
  });

  test("the mobile menu opens, and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button only exists on small screens");
    await page.goto("/tr");

    const menuButton = page.getByRole("button", { name: "Menüyü aç" });
    await menuButton.click();

    const mobileMenu = page.locator("#mobile-menu");
    await expect(mobileMenu).toBeVisible();
    await expect(mobileMenu.getByRole("link", { name: "Projeler" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(mobileMenu).toBeHidden();
    await expect(page.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
