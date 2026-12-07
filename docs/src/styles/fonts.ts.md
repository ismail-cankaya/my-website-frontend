# `src/styles/fonts.ts`

> **Özet:** Instrument Sans ve JetBrains Mono fontlarını `next/font` ile yükler ve CSS değişkeni olarak dışa açar.

## Ne işe yarar?
Fontlar Google Fonts'tan **derleme sırasında** indirilir ve bizim sunucumuzdan servis edilir. Ziyaretçinin tarayıcısı Google'a istek atmaz (gizlilik + hız). Karar 004'te seçilen fontlar burada koda geçer.

## Kod üzerinden açıklama
```ts
export const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});
```
- **`subsets`**: Font yalnızca gerekli harf gruplarıyla indirilir. `latin-ext` Türkçe harfleri (ğ, ş, ı, İ) içerir; olmasaydı bu harfler başka fontla görünürdü.
- **`weight`**: Yalnızca kullandığımız kalınlıklar (normal, orta, yarı kalın). Gereksiz dosya indirilmez.
- **`variable`**: Font, CSS değişkeni olarak sunulur. `tokens.css` bunu `--font-sans` içinde kullanır.
- **`display: "swap"`**: Font yüklenene kadar metin sistem fontuyla görünür, boş ekran olmaz.

`next/font` ayrıca yedek fontun ölçülerini Instrument Sans'a yaklaştırır ("Instrument Sans Fallback"). Font yüklendiğinde metin yerinden kaymaz. Bu kaymaya **CLS (Cumulative Layout Shift)** denir ve Google'ın performans ölçütlerinden biridir.

## Kullanılan kavramlar
- **Self-hosted fonts**, **Font subsetting**, **CLS**, **FOUT/swap**

## Bağlantılı dosyalar
- `src/app/[locale]/layout.tsx`: değişkenleri `<html>` etiketine ekler
- `src/styles/tokens.css`: `--font-sans`, `--font-mono`
- `my-website-docs/decisions/004-typography.md`
