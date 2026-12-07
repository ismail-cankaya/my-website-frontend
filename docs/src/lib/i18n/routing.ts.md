# `src/lib/i18n/routing.ts`

> **Özet:** Sitenin hangi dilleri desteklediğini ve varsayılan dilin hangisi olduğunu tanımlayan tek dosya. Dil ile ilgili her şey bilgiyi buradan alır.

## Ne işe yarar?
Proxy, navigasyon fonksiyonları, kök layout ve dil değiştirici aynı dil listesine ihtiyaç duyar. Liste tek yerde tutulursa yeni bir dil eklemek tek satırlık iş olur. Bu ilkenin adı **Single Source of Truth** (tek doğruluk kaynağı).

## Kod üzerinden açıklama
```ts
export const LOCALES = ["tr", "en"] as const;
export type AppLocale = (typeof LOCALES)[number];
```
`as const` olmadan TypeScript bu diziyi `string[]` sanır. `as const` ile tipi `readonly ["tr", "en"]` olur. `(typeof LOCALES)[number]` ise "bu dizinin herhangi bir elemanının tipi" demektir, yani `"tr" | "en"`. Böylece dil listesi hem çalışan kodda hem tiplerde tek yerden gelir.

```ts
localePrefix: "always",
```
Varsayılan dil dahil her adres dil ön ekiyle başlar: `/tr/...`. Bu, arama motorları için iki dilin adreslerini net ayırır.

```ts
export function isAppLocale(value: string | undefined): value is AppLocale {
  return LOCALES.some((locale) => locale === value);
}
```
Bu bir **type guard** (tip koruyucu). Dönüş tipindeki `value is AppLocale`, TypeScript'e şunu söyler: "bu fonksiyon `true` dönerse, `value` artık `AppLocale`'dir." Adresten gelen ve her şey olabilecek bir metni güvenli bir dil koduna çevirmek için kullanılır.

## Kullanılan kavramlar
- **Single Source of Truth**
- **Type guard / Type narrowing:** Bir kontrolün ardından TypeScript'in değişkenin tipini daraltması.
- **Literal types:** `"tr"` gibi tek bir değerden oluşan tipler.

## Bağlantılı dosyalar
- `src/proxy.ts`, `src/lib/i18n/navigation.ts`, `src/lib/i18n/request.ts`
- `src/lib/i18n/routing.test.ts`: testleri

## Dikkat
- Yeni dil eklenirse `messages/<dil>.json` dosyası ve `siteConfig.location` alanı da eklenmelidir.
