# `e2e/contact.spec.ts`

> **Özet:** İletişim formunu (hatalar, başarı, JavaScript'siz gönderim) ve Hakkımızda sayfasının bölüm sırasını test eder.

## Nasıl çalışır?
```ts
async function fillValidMessage(page: Page) { ... }
```
Geçerli bir mesajı dolduran yardımcı; iki test aynı adımları tekrar yazmaz.

```ts
test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  ...
});
```
Bu bloktaki testler JavaScript'i kapalı bir tarayıcıda çalışır. Form yine gönderilir ve başarı mesajı görünür: **progressive enhancement**'ın kanıtı.

## Ne test ediliyor?
1. Hatalı e-posta: durum mesajı, alanın `aria-invalid="true"` olması, hata metninin alana bağlı olması (`toHaveAccessibleDescription`) ve yazılan adın kaybolmaması.
2. Geçerli mesaj: başarı mesajı ve formun boşalması.
3. JavaScript kapalıyken geçerli mesaj gönderilebilir.
4. Hakkımızda (EN): `h2` başlıkları sırasıyla; "Get in touch" bağlantısının adresi `/en/contact`.

**Neden tıklanmıyor?** Buton sayfanın en altındadır. Playwright onu görünür alana kaydırırken yumuşak kaydırma (Lenis) ve `Reveal` animasyonu da çalışır; tıklama hareket eden butonu bazen ıskalıyordu. Ara sıra geçen, ara sıra kalan teste **flaky test** denir ve güveni yok eder. Testin amacı butonun nereye gittiğidir; bu yüzden adres (`href`) doğrudan kontrol edilir. Bağlantıya tıklayıp sayfa değiştirmek zaten başka testlerde denenir.

## Phase 7d–7e: kişisel site
Beklenen metinler güncellendi.

## Kullanılan kavramlar
- **End-to-end testing**, **Progressive enhancement testi**, **Accessibility assertions (`toHaveAccessibleDescription`)**

## Bağlantılı dosyalar
- `src/features/contact/`, `src/features/about/`, `src/components/ui/TextField.tsx`
