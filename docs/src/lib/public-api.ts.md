# `src/lib/public-api.ts`

> **Özet:** Sitenin API'nin herkese açık uçlarından okuması için iki küçük yardımcı: tam adres kurmak (`publicApiUrl`) ve "böyle bir şey yok" cevabını tanımak (`isMissing`).

## Fonksiyonlar
| Ad | Ne yapar |
|---|---|
| `publicApiUrl(path, query)` | `API_URL` + `/api/v1` + yol + sorgu. Değeri `undefined` olan sorgu alanı yazılmaz: `publicApiUrl("/posts", { locale: "tr", type: undefined })` → `…/api/v1/posts?locale=tr`. Değerler `URLSearchParams` ile kodlanır. |
| `isMissing(error)` | `ApiError` ve durum `404` ya da `400` ise `true`. `400`: API'nin okuyamadığı bir adres (bozuk slug); ziyaretçi için o da "sayfa yok"tur. |

Okuma sunucuda yapılır (Server Component, `"use cache"` fonksiyonları): tarayıcı API'ye hiç gitmez. Bu yüzden adres sitenin `/api/v1`'i değil, `API_URL`'dir (`getApiUrl`).

## Bağlantılı dosyalar
- `api-client.ts` (`getApiUrl`, `ApiError`), `public-api.test.ts`, `src/features/projects/api.ts`, `src/features/posts/api.ts`
