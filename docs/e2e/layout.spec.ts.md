# `e2e/layout.spec.ts`

> **Özet:** Sayfa çerçevesinin testleri: tanıtım sayfasının lacivert tema kullanması, "İçeriğe geç" bağlantısının klavyeyle çalışması ve mobil menünün açılıp Escape ile kapanması.

## Kod üzerinden açıklama
```ts
test("the mobile menu opens, and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only exists on small screens");
```
Aynı dosya iki profilde çalışır. Menü butonu yalnızca mobilde olduğu için masaüstünde test **bilerek atlanır** (skip) ve nedeni yazılır. Skip link testi de tersine yalnızca masaüstünde çalışır.

```ts
await page.keyboard.press("Tab");
await expect(skipLink).toBeFocused();
```
Gerçek klavye olayı gönderilir. İlk Tab'ın skip link'e gitmesi, onun sayfadaki ilk odaklanabilir öğe olduğunu kanıtlar.

```ts
await expect(page.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute("aria-expanded", "false");
```
Menü kapandıktan sonra butonun adının yine "Menüyü aç" olduğu ve `aria-expanded`'ın `false`'a döndüğü kontrol edilir. Görünüm ile erişilebilirlik bilgisi birlikte doğrulanır.

## Kullanılan kavramlar
- **Conditional skip**, **Keyboard accessibility testing**, **Role-based locators**

## Bağlantılı dosyalar
- `SiteHeader.tsx`, `PageShell.tsx`
