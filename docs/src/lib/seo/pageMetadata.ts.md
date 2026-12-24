# `src/lib/seo/pageMetadata.ts`

> **Özet:** Bir sayfanın arama motorları ve bağlantı önizlemeleri için bilgileri.

## Ne işe yarar?
Başlık, açıklama, iki dildeki adresler ve önizleme görseli tek yerde kurulur; sayfalar yalnızca kendi metinlerini verir.

## Nasıl çalışır? (adım adım)
1. Sayfanın kendi görseli varsa o, yoksa `public/og/<dil>.png` kullanılır.
2. `publishedAt` verilirse sayfa makale olarak işaretlenir.

## Kullanılan kavramlar
- **Open Graph:** WhatsApp, LinkedIn gibi uygulamaların bağlantı kartı için okuduğu etiketler.

## Bağlantılı dosyalar
- `src/lib/i18n/alternates.ts`: dil adresleri
