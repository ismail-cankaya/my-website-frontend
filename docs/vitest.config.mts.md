# `vitest.config.mts`

> **Özet:** Birim testi aracı Vitest'in ayarları. Testlerin hangi ortamda, hangi dosyalarda ve hangi yardımcılarla çalışacağını belirler.

## Ne işe yarar?
`npm test` komutu bu ayarlarla çalışır. React bileşenlerini tarayıcı açmadan test edebilmemizi sağlar.

## Nasıl çalışır? (adım adım)
1. `@vitejs/plugin-react` eklentisi JSX'i (`<Button />`) anlaşılır JavaScript'e çevirir.
2. `resolve.alias` ile `@/` kısayolu `src/` klasörüne yönlendirilir; `tsconfig.json`'daki ile aynıdır.
3. `test` bölümünde test ortamı ve kurallar tanımlanır.

## Kod üzerinden açıklama
```ts
environment: "jsdom",
```
**jsdom**, tarayıcıdaki `document` ve `window` nesnelerini Node.js içinde taklit eden bir kütüphanedir. Bileşen gerçek tarayıcı açılmadan "render" edilir ve DOM'u sorgulanabilir.

```ts
include: ["src/**/*.test.{ts,tsx}"],
```
Yalnızca `src/` altındaki `.test.ts(x)` dosyaları birim testidir. `e2e/` klasöründeki Playwright testleri ayrıdır ve buraya karışmaz.

```ts
css: { modules: { classNameStrategy: "non-scoped" } },
```
Normalde CSS Modules sınıf adlarını `button_x7f2a` gibi benzersiz hale getirir. Testte `toHaveClass("primary")` diyebilmek için sınıf adlarının olduğu gibi kalmasını istiyoruz.

## Kullanılan kavramlar
- **Unit test (birim testi):** Tek bir parçanın (fonksiyon, bileşen) tek başına doğru çalıştığını kontrol eden test.
- **Testing Pyramid:** Çok sayıda hızlı birim testi, daha az uçtan uca test.

## Bağlantılı dosyalar
- `vitest.setup.ts`: her testten önce çalışan hazırlık
- `src/**/*.test.tsx`: testlerin kendisi
