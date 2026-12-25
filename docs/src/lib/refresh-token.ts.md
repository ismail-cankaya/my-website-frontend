# `src/lib/refresh-token.ts`

> **Özet:** İsteğin sitenin kendi başlatma betiğinden gelip gelmediğini kontrol eder.

## Ne işe yarar?
`/api/refresh` ucunu korur. Anahtar bir yerde saklanmaz: `scripts/start-live.mjs` site her açılışında rastgele yenisini üretir.

## Nasıl çalışır? (adım adım)
1. `SITE_REFRESH_TOKEN` yoksa (geliştirme, testler) herkes reddedilir.
2. `Authorization: Bearer …` başlığı beklenen değerle karşılaştırılır.

## Kullanılan kavramlar
- **timingSafeEqual:** Karşılaştırma her zaman aynı sürede biter; saldırgan süreyi ölçerek anahtarı harf harf bulamaz. Yalnızca eşit uzunlukta çalışır, bu yüzden önce uzunluğa bakılır.

## Bağlantılı dosyalar
- `src/app/api/refresh/route.ts`: kullanan uç
- `scripts/start-live.mjs`: anahtarı üreten betik
