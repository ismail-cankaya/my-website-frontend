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

## Kullanılan kavramlar
- **Test lifecycle hooks:** `beforeEach`, `afterEach` gibi testlerin öncesinde/sonrasında çalışan fonksiyonlar.
- **Test isolation:** Her testin temiz bir ortamda başlaması.

## Bağlantılı dosyalar
- `vitest.config.mts`: bu dosyayı `setupFiles` ile yükler
