import { expect, test } from "@playwright/test";

import { createProject, signIn } from "./signIn";

test.describe("editing a project", () => {
  test("previews unsaved changes in a new tab, in both languages", async ({ page, context }) => {
    await signIn(page);
    const id = await createProject(page);
    await page.getByLabel("Başlık").fill("Önizleme Testi");
    await page.getByRole("tab", { name: "English" }).click();
    await page.getByLabel("Başlık").fill("Preview Test");

    const [preview] = await Promise.all([
      context.waitForEvent("page"),
      page.getByRole("button", { name: "Önizle ↗" }).click(),
    ]);

    await expect(preview).toHaveURL(`/tr/preview/projects/${id}`);
    await expect(preview.getByText("Önizleme — yayında değil")).toBeVisible();
    await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Önizleme Testi");

    await preview.getByRole("link", { name: "English" }).first().click();
    await expect(preview).toHaveURL(`/en/preview/projects/${id}`);
    await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Preview Test");
  });

  test("keeps previews away from visitors without a session", async ({ page }) => {
    await page.goto("/tr/preview/projects/01a263e8-0000-7000-8000-000000000000");

    await expect(page).toHaveURL(/\/admin\/login\?next=/);
  });

  test("shows a conflict when someone else saved first", async ({ browser }) => {
    const first = await (await browser.newContext()).newPage();
    const second = await (await browser.newContext()).newPage();
    await signIn(first);
    await signIn(second);
    const id = await createProject(first);
    await second.goto(`/admin/projects/${id}`);

    await first.getByLabel("Kategori").fill("Birinci");
    await first.getByRole("button", { name: "Kaydet" }).click();
    await expect(first.getByRole("status")).toHaveText("Kaydedildi.");

    await second.getByLabel("Kategori").fill("İkinci");
    await second.getByRole("button", { name: "Kaydet" }).click();
    const dialog = second.getByRole("dialog", { name: /başka biri tarafından/ });
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Güncel hâli yükle" }).click();
    await expect(second.getByLabel("Kategori")).toHaveValue("Birinci");
  });

  test("keeps the form when the session ends", async ({ page, context }) => {
    await signIn(page);
    await createProject(page);
    await page.getByLabel("Kategori").fill("Yazılan metin");

    await context.clearCookies();
    await page.getByRole("button", { name: "Kaydet" }).click();

    await expect(page.getByText(/Oturumunuz sona erdi/)).toBeVisible();
    await expect(page.getByRole("link", { name: "Yeni sekmede giriş yap" })).toBeVisible();
    await expect(page.getByLabel("Kategori")).toHaveValue("Yazılan metin");
  });

  test("asks before leaving with unsaved changes", async ({ page }) => {
    await signIn(page);
    const id = await createProject(page);
    await page.getByLabel("Kategori").fill("Kaydedilmedi");

    await page
      .getByRole("navigation", { name: "Yönetim menüsü" })
      .getByRole("link", { name: "Blog", exact: true })
      .click();
    const dialog = page.getByRole("dialog", { name: "Kaydetmeden çıkılsın mı?" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Vazgeç" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(`/admin/projects/${id}`);
    await expect(page.getByLabel("Kategori")).toHaveValue("Kaydedilmedi");
  });
});
