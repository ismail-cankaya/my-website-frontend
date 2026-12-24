import { expect, test, type Page } from "@playwright/test";

import { API_URL, createPost, signIn } from "./signIn";

type PostTexts = { title: string; excerpt: string; author: string; tag: string };

const TURKISH: PostTexts = {
  title: "E2E Yazısı",
  excerpt: "Panelde yazılıp yayınlanan bir yazı.",
  author: "Test Ekibi",
  tag: "Test",
};

const ENGLISH: PostTexts = {
  title: "E2E Post",
  excerpt: "A post written and published in the panel.",
  author: "Test Team",
  tag: "Testing",
};

function publicPost(slug: string, locale: "tr" | "en") {
  return `${API_URL}/api/v1/posts/${slug}?locale=${locale}`;
}

function bodyEditor(page: Page) {
  return page.getByRole("textbox", { name: "Gövde", exact: true });
}

function toolbar(page: Page) {
  return page.getByRole("toolbar", { name: "Gövde araçları" });
}

async function fillTexts(page: Page, texts: PostTexts) {
  await page.getByLabel("Başlık", { exact: true }).fill(texts.title);
  await page.getByLabel("Özet", { exact: true }).fill(texts.excerpt);
  await page.getByLabel("Yazar", { exact: true }).fill(texts.author);
  await page.getByLabel("Etiketler", { exact: true }).fill(texts.tag);
  await page.getByLabel("Etiketler", { exact: true }).press("Enter");
}

// A heading, a paragraph with a bold word and a note box, written with the toolbar.
async function writeBody(page: Page, words: { heading: string; text: string; note: string }) {
  await bodyEditor(page).click();
  await toolbar(page).getByRole("combobox", { name: "Paragraf biçimi" }).selectOption("heading2");
  await page.keyboard.type(words.heading);
  await page.keyboard.press("Enter");
  await page.keyboard.type(`${words.text} `);
  await toolbar(page).getByRole("button", { name: "Kalın" }).click();
  await page.keyboard.type("kalın");
  await toolbar(page).getByRole("button", { name: "Kalın" }).click();
  await page.keyboard.press("Enter");
  await toolbar(page).getByRole("button", { name: "Not kutusu" }).click();
  await page.keyboard.type(words.note);
}

test("a blog post goes from empty draft to the site and away again", async ({ page, request }) => {
  await signIn(page);
  await createPost(page, "Yeni blog yazısı");

  // Publishing an empty post lists what is missing, the body included.
  await page.getByRole("button", { name: "Yayınla" }).click();
  // filter: Next.js's route announcer is an alert too.
  await expect(
    page.getByRole("alert").filter({ hasText: "Yayınlamak için eksikleri tamamlayın." }),
  ).toBeVisible();
  await expect(page.getByRole("tab", { name: "English, eksik alan var" })).toBeVisible();
  await expect(bodyEditor(page)).toHaveAccessibleDescription("Yayınlamak için gerekli.");

  // Write it in both languages.
  await page.getByLabel("Kapak çizimi").selectOption({ label: "Kod ekranı" });
  await fillTexts(page, TURKISH);
  await expect(page.getByLabel("Adres", { exact: true })).toHaveValue("e2e-yazisi");
  await writeBody(page, { heading: "Giriş", text: "İlk paragraf", note: "Bir not." });
  await expect(toolbar(page).getByRole("button", { name: "Not kutusu" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.getByRole("tab", { name: /English/ }).click();
  await fillTexts(page, ENGLISH);
  await writeBody(page, { heading: "Intro", text: "First paragraph", note: "A note." });

  await page.getByRole("button", { name: "Yayınla" }).click();
  await expect(page.getByRole("status")).toHaveText("Yayınlandı.");
  await expect(page.getByText("Kaydedilmemiş değişiklik")).toHaveCount(0);

  // The API serves exactly what the editor wrote.
  const response = await request.get(publicPost("e2e-yazisi", "tr"));
  expect(response.status()).toBe(200);
  const { data } = await response.json();
  expect(data.body.content).toEqual([
    { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Giriş" }] },
    {
      type: "paragraph",
      content: [
        { type: "text", text: "İlk paragraf " },
        { type: "text", text: "kalın", marks: [{ type: "bold" }] },
      ],
    },
    {
      type: "callout",
      content: [{ type: "paragraph", content: [{ type: "text", text: "Bir not." }] }],
    },
  ]);
  expect((await request.get(publicPost("e2e-post", "en"))).status()).toBe(200);

  // The site shows it at once: publishing dropped the site's cached posts.
  const site = await page.context().newPage();
  await site.goto("/tr/blog");
  await expect(site.getByRole("link", { name: /E2E Yazısı/ }).first()).toBeVisible();
  await site.goto("/tr/blog/e2e-yazisi");
  await expect(site.getByRole("heading", { level: 1 })).toHaveText("E2E Yazısı");
  await expect(site.getByRole("heading", { level: 2, name: "Giriş" })).toBeVisible();
  await site.goto("/en/blog/e2e-yazisi");
  await expect(site).toHaveURL("/en/blog/e2e-post");

  // Take it off the site, then delete it.
  await page.getByRole("button", { name: "Yayından kaldır" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Yayından kaldır" }).click();
  await expect(page.getByRole("status")).toHaveText("Yayından kaldırıldı.");
  expect((await request.get(publicPost("e2e-yazisi", "tr"))).status()).toBe(404);
  await site.goto("/tr/blog/e2e-yazisi");
  await expect(site.getByRole("heading", { level: 1 })).toHaveText("Aradığınız sayfa bulunamadı.");
  await site.goto("/tr/blog");
  await expect(site.getByRole("link", { name: /E2E Yazısı/ })).toHaveCount(0);
  await site.close();

  await page.getByRole("button", { name: "Sil" }).click();
  const dialog = page.getByRole("dialog", { name: "Yazı silinsin mi?" });
  await dialog.getByRole("button", { name: "Sil" }).click();
  await expect(page).toHaveURL("/admin/blog");
  await expect(page.getByRole("link", { name: "E2E Yazısı" })).toHaveCount(0);
});

test("lists blog posts and news in their own sections and filters them by status", async ({
  page,
}) => {
  await signIn(page);
  const menu = page.getByRole("navigation", { name: "Yönetim menüsü" });
  const list = page.getByRole("list", { name: "Yazılar, son değişen en üstte" });

  await menu.getByRole("link", { name: "Haberler" }).click();
  await expect(page).toHaveURL("/admin/news");
  await expect(page.getByRole("heading", { level: 1, name: "Haberler" })).toBeVisible();
  await expect(
    list.getByRole("link", { name: "Saha Ekibi'nin yeni sürümü yayında" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Yeni haber" })).toBeVisible();

  // A new, empty blog draft shows under "Taslak" on the blog list, not under "Yayında".
  await createPost(page, "Yeni blog yazısı");
  await menu.getByRole("link", { name: "Blog", exact: true }).click();
  await expect(page).toHaveURL("/admin/blog");
  const filters = page.getByRole("navigation", { name: "Duruma göre" });

  await filters.getByRole("link", { name: "Taslak", exact: true }).click();
  await expect(page).toHaveURL("/admin/blog?status=draft");
  await expect(list.getByRole("link", { name: "Adsız yazı" }).first()).toBeVisible();

  await filters.getByRole("link", { name: "Yayında", exact: true }).click();
  await expect(page).toHaveURL("/admin/blog?status=published");
  await expect(list.getByRole("link", { name: "Adsız yazı" })).toHaveCount(0);
  await expect(list.getByRole("listitem").first()).toBeVisible();
});

test("previews a news draft on the sand page, in both languages", async ({ page, context }) => {
  await signIn(page);
  const id = await createPost(page, "Yeni haber");
  await page.getByLabel("Başlık", { exact: true }).fill("Önizleme Haberi");
  await writeBody(page, { heading: "Ne değişti", text: "Yeni sürüm", note: "Not" });
  await page.getByRole("tab", { name: "English" }).click();
  await page.getByLabel("Başlık", { exact: true }).fill("Preview News");

  const [preview] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("button", { name: "Önizle ↗" }).click(),
  ]);

  await expect(preview).toHaveURL(`/tr/preview/posts/${id}`);
  await expect(preview.getByText("Önizleme — yayında değil")).toBeVisible();
  await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Önizleme Haberi");
  await expect(preview.getByRole("heading", { level: 2, name: "Ne değişti" })).toBeVisible();
  await expect(preview.getByRole("note").filter({ hasText: "Not" })).toBeVisible();

  await preview.getByRole("link", { name: "English" }).first().click();
  await expect(preview).toHaveURL(`/en/preview/posts/${id}`);
  await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Preview News");
});

test("refuses a link that could run code", async ({ page }) => {
  await signIn(page);
  await createPost(page, "Yeni blog yazısı");
  await bodyEditor(page).click();
  await page.keyboard.type("Tıklayın");
  await page.keyboard.press("Shift+Home");

  await toolbar(page).getByRole("button", { name: "Bağlantı" }).click();
  await page.getByRole("textbox", { name: "Bağlantı adresi" }).fill("javascript:alert(1)");
  await page.keyboard.press("Enter");
  await expect(page.getByText(/Bu adres kullanılamaz/)).toBeVisible();

  await page.getByRole("textbox", { name: "Bağlantı adresi" }).fill("https://example.com");
  await page.keyboard.press("Enter");
  await expect(bodyEditor(page).getByRole("link", { name: "Tıklayın" })).toHaveAttribute(
    "href",
    "https://example.com",
  );
});

test("keeps two posts from sharing an address", async ({ page }) => {
  await signIn(page);
  await createPost(page, "Yeni haber");
  await page.getByLabel("Kapak çizimi").selectOption({ label: "Grafik" });
  await fillTexts(page, TURKISH);
  // The address of a sample news item (backend seed data).
  await page.getByLabel("Adres", { exact: true }).fill("saha-ekibi-yeni-surum");
  await writeBody(page, { heading: "Başlık", text: "Metin", note: "Not" });
  await page.getByRole("tab", { name: "English" }).click();
  await fillTexts(page, { ...ENGLISH, title: "Shared Address" });
  await writeBody(page, { heading: "Heading", text: "Text", note: "Note" });

  await page.getByRole("button", { name: "Yayınla" }).click();

  await expect(
    page.getByRole("alert").filter({ hasText: "Adres başka bir içerikte kullanılıyor." }),
  ).toBeVisible();
  await page.getByRole("tab", { name: /Türkçe/ }).click();
  await expect(page.getByLabel("Adres", { exact: true })).toHaveAccessibleDescription(
    /Bu adres başka bir içerikte kullanılıyor\./,
  );
});
