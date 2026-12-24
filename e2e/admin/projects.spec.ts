import { expect, test, type Page } from "@playwright/test";

import { API_URL, createProject, signIn } from "./signIn";

type Texts = Record<string, string>;

const TURKISH: Texts = {
  Başlık: "E2E Projesi",
  Kategori: "Web uygulaması",
  "Ana cümle": "Uçtan uca test edilen proje.",
  Özet: "Panelden oluşturulup yayınlanan bir proje.",
  Platform: "Web",
  Rol: "Geliştirme",
  Problem: "Elle test yavaştı.",
  Çözüm: "Testler kendiliğinden çalışıyor.",
  Sonuç: "Her değişiklik denetleniyor.",
};

const ENGLISH: Texts = {
  Başlık: "E2E Project",
  Kategori: "Web application",
  "Ana cümle": "A project tested end to end.",
  Özet: "A project created and published from the panel.",
  Platform: "Web",
  Rol: "Development",
  Problem: "Manual testing was slow.",
  Çözüm: "Tests run by themselves.",
  Sonuç: "Every change is checked.",
};

async function fillTexts(page: Page, texts: Texts) {
  for (const [label, value] of Object.entries(texts)) {
    await page.getByLabel(label, { exact: true }).fill(value);
  }
}

function publicProject(slug: string) {
  return `${API_URL}/api/v1/projects/${slug}?locale=tr`;
}

function rowTitles(page: Page) {
  return page.getByRole("list", { name: "Projeler, sitedeki sırayla" }).getByRole("link");
}

async function positionOf(page: Page, title: string): Promise<number> {
  return (await rowTitles(page).allTextContents()).indexOf(title);
}

test("a project goes from empty draft to the site and away again", async ({ page, request }) => {
  await signIn(page);
  await createProject(page);

  // Half a project: saved, but publishing lists what is missing.
  await page.getByLabel("Başlık").fill("E2E Projesi");
  await expect(page.getByLabel("Adres")).toHaveValue("e2e-projesi");
  await page.getByRole("button", { name: "Kaydet" }).click();
  await expect(page.getByRole("status")).toHaveText("Kaydedildi.");

  await page.getByRole("button", { name: "Yayınla" }).click();
  // filter: Next.js's route announcer is an alert too.
  await expect(
    page.getByRole("alert").filter({ hasText: "Yayınlamak için eksikleri tamamlayın." }),
  ).toBeVisible();
  await expect(page.getByRole("tab", { name: "English, eksik alan var" })).toBeVisible();
  await expect(page.getByLabel("Kategori")).toHaveAccessibleDescription("Yayınlamak için gerekli.");

  // Complete it and publish.
  await page.getByLabel("Yıl").fill("2026");
  await page.getByLabel("Çizim").selectOption({ label: "Liste" });
  await fillTexts(page, TURKISH);
  await page.getByRole("tab", { name: /English/ }).click();
  await fillTexts(page, ENGLISH);
  await page.getByRole("button", { name: "Yayınla" }).click();

  await expect(page.getByRole("status")).toHaveText("Yayınlandı.");
  // visible: Next.js keeps the previous page (the list, with its badges) hidden in the DOM.
  await expect(page.getByText("Yayında", { exact: true }).filter({ visible: true })).toBeVisible();
  expect((await request.get(publicProject("e2e-projesi"))).status()).toBe(200);

  // The site shows it at once: publishing dropped the site's cached projects.
  const site = await page.context().newPage();
  await site.goto("/tr/projeler");
  await expect(site.getByRole("link", { name: /E2E Projesi/ }).first()).toBeVisible();
  await site.goto("/tr/projeler/e2e-projesi");
  await expect(site.getByRole("heading", { level: 1 })).toHaveText("E2E Projesi");

  // Move it up one place; the order survives a reload. (Other tests' drafts
  // may be in the list too, so the position is compared, not fixed.)
  await page.getByRole("link", { name: "Projeler" }).first().click();
  await expect(rowTitles(page).filter({ hasText: "E2E Projesi" })).toBeVisible();
  const before = await positionOf(page, "E2E Projesi");
  await page.getByRole("button", { name: "E2E Projesi yukarı taşı" }).click();
  await expect.poll(() => positionOf(page, "E2E Projesi")).toBe(before - 1);
  // The list moves at once; the save runs behind it. Its end opens the buttons again.
  await expect(page.getByRole("button", { name: "E2E Projesi aşağı taşı" })).toBeEnabled();
  await page.reload();
  await expect.poll(() => positionOf(page, "E2E Projesi")).toBe(before - 1);

  // Take it off the site, then delete it.
  await rowTitles(page).filter({ hasText: "E2E Projesi" }).click();
  await page.getByRole("button", { name: "Yayından kaldır" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Yayından kaldır" }).click();
  await expect(page.getByRole("status")).toHaveText("Yayından kaldırıldı.");
  expect((await request.get(publicProject("e2e-projesi"))).status()).toBe(404);
  await site.goto("/tr/projeler");
  await expect(site.getByRole("link", { name: /E2E Projesi/ })).toHaveCount(0);
  await site.close();

  await page.getByRole("button", { name: "Sil" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Sil" }).click();
  await expect(page).toHaveURL("/admin/projects");
  await expect(rowTitles(page).filter({ hasText: "E2E Projesi" })).toHaveCount(0);
});

// The smallest real PNG: one pixel.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64",
);

test("a picture is uploaded, saved with the draft and shown", async ({ page }) => {
  await signIn(page);
  await createProject(page);
  await page.getByLabel("Başlık").fill("Görselli Proje");

  await page
    .getByLabel("Görsel yükle")
    .setInputFiles({ name: "ekran.png", mimeType: "image/png", buffer: PNG });
  await expect(page.getByRole("img", { name: "Yüklenen görsel" })).toBeVisible();
  await page.getByLabel("Kaynak kod (GitHub)").fill("https://github.com/example/project");
  await page.getByRole("button", { name: "Kaydet" }).click();
  await expect(page.getByRole("status")).toHaveText("Kaydedildi.");

  await page.reload();
  const picture = page.getByRole("img", { name: "Yüklenen görsel" });
  await expect(picture).toBeVisible();
  // The file really came back from the API, through the site's own address.
  await expect
    .poll(() => picture.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBe(1);
  await expect(page.getByLabel("Kaynak kod (GitHub)")).toHaveValue(
    "https://github.com/example/project",
  );

  await page.getByRole("button", { name: "Sil" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Sil" }).click();
  await expect(page).toHaveURL("/admin/projects");
});
