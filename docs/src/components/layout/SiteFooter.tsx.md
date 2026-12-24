# `src/components/layout/SiteFooter.tsx`

> **Özet:** Sayfanın altındaki şerit: telif satırı (yıl + şirket adı) ve konum. Sunucuda üretilir; yıl bilgisi önbellekte tutulur.

## Ne işe yarar?
Her sayfanın sonunda görünür. Phase 3'te footer'a menü ve sosyal bağlantılar eklenecek.

## Nasıl çalışır? (adım adım)
1. Footer metinleri ve geçerli dil sunucuda alınır.
2. Yıl `getCurrentYear()` ile hesaplanır (önbellekli).
3. Konum dile göre `siteConfig.location`'dan seçilir.

## Kod üzerinden açıklama
```tsx
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
```
Cache Components açıkken Next.js, `new Date()` gibi her çalıştığında farklı sonuç verebilecek kodlar için bir karar ister: "Bu değer her istekte mi hesaplansın, yoksa önbellekten mi gelsin?" Karar verilmezse derleme hata verir.

`"use cache"` direktifi fonksiyonun sonucunu önbelleğe alır. `cacheLife("days")` önbelleğin günde bir yenileneceğini söyler. Yıl her istekte hesaplanmaz, sayfa statik kalır ve yılbaşında en geç bir gün içinde güncellenir.

```tsx
const location = isAppLocale(locale) ? siteConfig.location[locale] : siteConfig.location.tr;
```
`getLocale()` `string` döner; `isAppLocale` tip koruyucusu bunu `"tr" | "en"` tipine daraltır. Daralmadan sonra `siteConfig.location[locale]` güvenle okunur.

## Phase 7c
Gizlilik bağlantısı eklendi.

## Phase 7d–7e: kişisel site
Konum ve hesaplar `children` olarak gelir.

## Phase 7g: arama, etiketler, RSS
RSS bağlantısı eklendi.

## Kullanılan kavramlar
- **`"use cache"` directive**, **Cache lifetime**, **Deterministic rendering**
- **Async Server Component**, **Type narrowing**

## Bağlantılı dosyalar
- `SiteFooter.module.css`, `src/config/site.ts`, `next.config.ts` (`cacheComponents`)
