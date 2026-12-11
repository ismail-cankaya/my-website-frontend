# `src/features/posts/api.test.ts`

> **Özet:** Yazı facade'ının testleri, sahte bir API ile: liste bütün sayfalarıyla okunur (sahte API ikişer yazı gönderir, iki istek), tür verilince sorguya eklenir, boş sayfada durulur; son yazılar ve ilgili yazılar listeden kesilir; tek yazı okuma süresiyle gelir, `404` → `null`; bütün dillerin slug'ları listelenir.

## Nasıl çalışır?
- `fetch` sahte bir fonksiyonla değiştirilir (`vi.stubGlobal`); `/api/v1/posts` için adresteki `page`'e göre bir dilim ve `meta` döner.
- `next/cache` taklit edilir: Next.js dışında önbellek yoktur.
- Gövde `bodyBuilders.ts` ile kurulur.

## Bağlantılı dosyalar
- `api.ts`, `bodyBuilders.ts`
