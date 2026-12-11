# `src/features/admin/formErrors.ts`

> **Özet:** API'nin hata cevabını formun göstereceği şeye çevirir: her alanın altına bir hata, eksik alanı olan dil sekmesine kırmızı nokta, formun üstüne tek bir mesaj. Metin değil **mesaj anahtarı** döndürür; çeviriyi bileşen yapar (`admin.errors.*`).

## Kurallar
| API cevabı | Alan hatası | Formun üstündeki mesaj |
|---|---|---|
| `VALIDATION_ERROR`, mesaj `"Required"` ya da `"… received null"` | `required` — "Yayınlamak için gerekli." | `notReady` |
| `VALIDATION_ERROR`, yol `.slug` ile bitiyor | `slugFormat` — "Yalnızca küçük harf, rakam ve tek tire." | `notReady` |
| `VALIDATION_ERROR`, diğer | `invalid` — "Geçersiz değer." | `notReady` |
| `SLUG_TAKEN` | `slugTaken` — "Bu adres başka bir içerikte kullanılıyor." | `slugTaken` |
| `EDIT_CONFLICT`, `401` | — (çakışma diyaloğu ve oturum mesajı gösterir) | — |
| diğer her şey (ağ, sunucu, `NOT_PUBLISHED`…) | — | `generic` — "İşlem tamamlanamadı. Tekrar deneyin." |

Dil işareti: `translations.<dil>.*` ve `metrics.<n>.label.<dil>` yolları o dili işaretler; `year`, `visual` gibi ortak alanlar hiçbir dili işaretlemez.

## Kod üzerinden açıklama
```ts
if (detail.message === "Required" || detail.message.includes("received null")) return "required";
```
API boş metin için `"Required"` yazar; boş yıl ya da çizim (`null`) için Zod'un kendi mesajı gelir ("expected number, received null"). İkisi de admin için aynı şeydir: alan doldurulmamış.

```ts
return path.startsWith("content.") ? path.slice("content.".length) : path;
```
API yolu istek gövdesine göre yazabilir (`content.translations.en.title`); form yolları içeriğe göredir (`translations.en.title`).

## Kullanılan kavramlar
- **Error mapping**, **mesaj anahtarı / i18n ayrımı**, **type narrowing** (`instanceof ApiError`).

## Bağlantılı dosyalar
- `src/lib/api-client.ts` (`ApiError`), `src/messages/admin.tr.json` (`errors`), `formErrors.test.ts`
