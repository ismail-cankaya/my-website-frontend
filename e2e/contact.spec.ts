import { expect, test, type Page } from "@playwright/test";

async function fillValidMessage(page: Page) {
  await page.getByLabel("Adınız").fill("Ada Yılmaz");
  await page.getByLabel("E-posta adresiniz").fill("ada@example.com");
  await page.getByLabel("Konu").fill("Yeni proje");
  await page.getByLabel("Mesajınız").fill("Bir mobil uygulama için görüşmek istiyoruz.");
}

test.describe("contact form", () => {
  test("shows an error under each wrong field and keeps what was typed", async ({ page }) => {
    await page.goto("/tr/iletisim");

    await page.getByLabel("Adınız").fill("Ada Yılmaz");
    await page.getByLabel("E-posta adresiniz").fill("ada@");
    await page.getByRole("button", { name: "Gönder" }).click();

    await expect(page.getByRole("status")).toHaveText("Lütfen işaretli alanları düzeltin.");
    await expect(page.getByLabel("E-posta adresiniz")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("E-posta adresiniz")).toHaveAccessibleDescription(
      "Geçerli bir e-posta adresi yazın.",
    );
    await expect(page.getByLabel("Adınız")).toHaveValue("Ada Yılmaz");
  });

  test("confirms a valid message and empties the form", async ({ page }) => {
    await page.goto("/tr/iletisim");

    await fillValidMessage(page);
    await page.getByRole("button", { name: "Gönder" }).click();

    await expect(page.getByRole("status")).toHaveText(/mesajınız bize ulaştı/);
    await expect(page.getByLabel("Adınız")).toHaveValue("");
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("the form still sends and answers", async ({ page }) => {
      await page.goto("/tr/iletisim");

      await fillValidMessage(page);
      await page.getByRole("button", { name: "Gönder" }).click();

      await expect(page.getByRole("status")).toHaveText(/mesajınız bize ulaştı/);
    });
  });
});

test.describe("about page", () => {
  test("shows its sections in order and ends with the contact call", async ({ page }) => {
    await page.goto("/en/about");

    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Our principles",
      "How we work",
      "Let's build something together.",
    ]);
    // Checked through its address, not a click: the button sits at the very bottom, and a
    // click there races with smooth scrolling and the reveal animation (flaky test).
    await expect(
      page.getByRole("main").getByRole("link", { name: "Get in touch" }),
    ).toHaveAttribute("href", "/en/contact");
  });
});
