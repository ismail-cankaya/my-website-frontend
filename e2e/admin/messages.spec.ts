import { expect, test } from "@playwright/test";

import { API_URL, signIn } from "./signIn";

test("a visitor's message is read, answered and deleted in the panel", async ({
  page,
  request,
}) => {
  const subject = "E2E mesajı";
  const sent = await request.post(`${API_URL}/api/v1/contact`, {
    data: {
      name: "Ada Yılmaz",
      email: "ada@example.com",
      subject,
      message: "Bir mobil uygulama için görüşmek istiyorum.",
      locale: "tr",
    },
  });
  expect(sent.status()).toBe(204);

  await signIn(page);
  await page.getByRole("link", { name: /Mesajlar \d+ okunmamış/ }).click();
  const item = page.getByRole("listitem").filter({ hasText: subject });
  await item.getByText(subject).click();

  await expect(item.getByText("Bir mobil uygulama için")).toBeVisible();
  await expect(item.getByText("Okunmadı:")).toHaveCount(0);
  await expect(item.getByRole("link", { name: "E-postayla yanıtla" })).toHaveAttribute(
    "href",
    /^mailto:ada@example\.com/,
  );

  await item.getByRole("button", { name: "Sil" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Sil" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: subject })).toHaveCount(0);
});
