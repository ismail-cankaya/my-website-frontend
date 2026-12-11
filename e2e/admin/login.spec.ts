import { expect, test } from "@playwright/test";

import { fillSignIn } from "./signIn";

test.describe("admin sign-in", () => {
  test("sends a visitor without a session to the sign-in page", async ({ page }) => {
    await page.goto("/admin/projects");

    await expect(page).toHaveURL("/admin/login?next=%2Fadmin%2Fprojects");
    await expect(page.getByRole("heading", { name: "Giriş yap" })).toBeVisible();
  });

  test("says when the password is wrong", async ({ page }) => {
    await page.goto("/admin/login");

    await fillSignIn(page, "not-the-password");

    // filter: Next.js's route announcer is an alert too.
    await expect(
      page.getByRole("alert").filter({ hasText: "E-posta ya da şifre yanlış." }),
    ).toBeVisible();
    await expect(page.getByLabel("Şifre")).toHaveValue("");
  });

  test("returns to the page asked for, and signs out", async ({ page }) => {
    await page.goto("/admin/projects");
    await fillSignIn(page);
    await expect(page).toHaveURL("/admin/projects");
    await expect(page.getByRole("heading", { name: "Projeler" })).toBeVisible();

    await page.getByRole("button", { name: "Çıkış yap" }).click();
    await expect(page).toHaveURL("/admin/login");

    await page.goto("/admin/projects");
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
