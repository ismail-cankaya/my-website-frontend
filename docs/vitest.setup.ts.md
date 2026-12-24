# `vitest.setup.ts`

> **Özet:** Her test dosyasından önce çalışan hazırlık dosyası. Ek doğrulama fonksiyonlarını yükler ve her testten sonra ekranı temizler.

## Kod üzerinden açıklama
```ts
import "@testing-library/jest-dom/vitest";
```
`expect(...)` içine DOM'a özel doğrulamalar ekler: `toBeVisible()`, `toHaveClass()`, `toBeDisabled()`, `toHaveAttribute()`. Bunlar olmasaydı "buton devre dışı mı?" sorusunu elle `element.disabled === true` diye yazardık.

```ts
afterEach(() => {
  cleanup();
});
```
Her testten sonra render edilen bileşenleri DOM'dan kaldırır. Böylece bir testin bıraktığı buton, sonraki testin `getByRole("button")` sorgusunu bozmaz. Bu, **test izolasyonu** ilkesidir: testler birbirinden bağımsız olmalı ve hangi sırayla çalışırlarsa çalışsınlar aynı sonucu vermelidir.

## Phase 7b: yüklenen görseller
jsdom metnin ekrandaki yerini ölçemez; yazı editörü tıklamadan sonra bunu sorar. Boş yanıt veren üç yedek eklendi. Önceden testler geçtiği hâlde `npm test` hata koduyla bitiyordu.

## Phase 7d–7e: kişisel site
`IntersectionObserver` için boş bir yedek eklendi: Motion ekrana girme animasyonlarında onu arar.

## Kullanılan kavramlar
- **Test lifecycle hooks:** `beforeEach`, `afterEach` gibi testlerin öncesinde/sonrasında çalışan fonksiyonlar.
- **Test isolation:** Her testin temiz bir ortamda başlaması.

## Bağlantılı dosyalar
- `vitest.config.mts`: bu dosyayı `setupFiles` ile yükler

## `<dialog>` taklidi (Phase 6)
jsdom `<dialog>` öğesini tanır ama `showModal()` ve `close()` yöntemlerini içermez. Kurulum bu yöntemler yoksa basit bir taklit ekler: `showModal()` `open` özniteliğini koyar, `close()` kaldırır. Panelin `ConfirmDialog` testleri için yeterlidir. Gerçek tarayıcıdaki odak tuzağı ve arka plan karartma taklit edilmez; onları uçtan uca testler (Playwright) gerçek tarayıcıda görür.
