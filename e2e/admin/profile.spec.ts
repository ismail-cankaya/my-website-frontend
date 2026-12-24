import { expect, test } from "@playwright/test";

import { signIn } from "./signIn";

test("the profile saved in the panel is on the site at once", async ({ page }) => {
  await signIn(page);
  await page.getByRole("link", { name: "Hakkımda" }).click();

  await page.getByLabel("GitHub").fill("github.com/example");
  await page.getByLabel("Unvan").fill("Yazılım geliştirici");
  await page.getByLabel("Tanıtım", { exact: true }).fill("İlk paragraf.\n\nİkinci paragraf.");
  await page.getByRole("button", { name: "Grup ekle" }).click();
  await page.getByLabel("Grup adı (Türkçe)").fill("Diller");
  await page.getByLabel("Grup adı (English)").fill("Languages");
  await page.getByRole("textbox", { name: "Yetkinlikler" }).fill("Go,");
  await page.getByRole("button", { name: "Kayıt ekle" }).click();
  await page.getByLabel("Tür", { exact: true }).selectOption({ label: "Eğitim" });
  await page.getByLabel("Başlangıç yılı").fill("2023");
  await page.getByLabel("Başlık (Türkçe)").fill("Örnek bölüm");
  await page.getByLabel("Başlık (English)").fill("Example department");
  await page.getByLabel(/PDF yükle/).setInputFiles({
    name: "cv.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\n%%EOF"),
  });
  await expect(page.getByRole("link", { name: "Yüklenen PDF’i aç" })).toBeVisible();

  // An address without https is refused; nothing typed is lost.
  await page.getByRole("button", { name: "Kaydet" }).click();
  await expect(page.getByLabel("GitHub")).toHaveAccessibleDescription("Geçersiz değer.");
  await page.getByLabel("GitHub").fill("https://github.com/example");
  await page.getByRole("button", { name: "Kaydet" }).click();
  await expect(page.getByRole("status")).toHaveText("Kaydedildi, sitede yayında.");

  const site = await page.context().newPage();
  await site.goto("/tr/hakkimda");
  const main = site.getByRole("main");
  await expect(main.getByText("Yazılım geliştirici", { exact: true })).toBeVisible();
  await expect(main.getByText("İkinci paragraf.")).toBeVisible();
  await expect(main.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/example",
  );
  await expect(main.getByRole("heading", { level: 4, name: "Örnek bölüm" })).toBeVisible();
  await expect(main.getByText("2023 — devam ediyor")).toBeVisible();

  const cv = await main.getByRole("link", { name: "Özgeçmişi indir (PDF)" }).getAttribute("href");
  const file = await site.request.get(cv ?? "");
  expect(file.headers()["content-type"]).toContain("application/pdf");
});
