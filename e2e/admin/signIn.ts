import { expect, type Page } from "@playwright/test";

// The account `npm run e2e:prepare` opens (backend .env.e2e). The defaults are
// the values in .env.e2e.example.
export const ADMIN = {
  email: process.env.E2E_ADMIN_EMAIL ?? "e2e@example.com",
  password: process.env.E2E_ADMIN_PASSWORD ?? "end-to-end-admin-password",
};

export const API_URL = "http://127.0.0.1:4100";

export async function fillSignIn(page: Page, password = ADMIN.password) {
  await page.getByLabel("E-posta").fill(ADMIN.email);
  await page.getByLabel("Şifre").fill(password);
  await page.getByRole("button", { name: "Giriş yap" }).click();
}

/** Signs in and waits for the project list. */
export async function signIn(page: Page) {
  await page.goto("/admin/login");
  await fillSignIn(page);
  await expect(page).toHaveURL("/admin/projects");
}

/** Creates an empty project with "Yeni proje" and returns its id (from the address). */
export async function createProject(page: Page): Promise<string> {
  await page.goto("/admin/projects");
  await page.getByRole("button", { name: "Yeni proje" }).click();
  await expect(page).toHaveURL(/\/admin\/projects\/[\w-]+$/);
  await expect(page.getByLabel("Başlık")).toBeVisible();
  return page.url().split("/").at(-1) ?? "";
}

/** Creates an empty post with "Yeni blog yazısı" (on /admin/blog) or "Yeni haber" (on /admin/news) and returns its id. */
export async function createPost(page: Page, button: "Yeni blog yazısı" | "Yeni haber") {
  await page.goto(button === "Yeni haber" ? "/admin/news" : "/admin/blog");
  await page.getByRole("button", { name: button }).click();
  await expect(page).toHaveURL(/\/admin\/posts\/[\w-]+$/);
  await expect(page.getByLabel("Başlık")).toBeVisible();
  return page.url().split("/").at(-1) ?? "";
}
