# `src/features/admin/formErrors.ts`

> **Özet:** API'nin hata cevabını formun göstereceği şeye çevirir: her alanın altına bir hata, eksik alanı olan dil sekmesine kırmızı nokta, formun üstüne tek bir mesaj. Metin değil **mesaj anahtarı** döndürür; çeviriyi bileşen yapar (`admin.errors.*`).

## Kurallar
| API cevabı | Alan hatası | Formun üstündeki mesaj |
|---|---|---|
| `VALIDATION_ERROR`, taslakta o alan boş (ya da mesaj `"Required"` / `"… received null"`) | `required` — "Yayınlamak için gerekli." | `notReady` |
| `VALIDATION_ERROR`, yol `.slug` ile bitiyor | `slugFormat` — "Yalnızca küçük harf, rakam ve tek tire." | `notReady` |
| `VALIDATION_ERROR`, diğer | `invalid` — "Geçersiz değer." | `notReady` |
| `SLUG_TAKEN` | `slugTaken` — "Bu adres başka bir içerikte kullanılıyor." | `slugTaken` |
| `EDIT_CONFLICT`, `401` | — (çakışma diyaloğu ve oturum mesajı gösterir) | — |
| diğer her şey (ağ, sunucu, `NOT_PUBLISHED`…) | — | `generic` — "İşlem tamamlanamadı. Tekrar deneyin." |

**Tek kutu olan alanlar:** `body`, `tags`, `technologies`. Hatanın yolu bunların içine iniyorsa (`translations.tr.body.content.3.content.0.text`, `tags.2`) hata alanın bütününe yazılır (`translations.tr.body`, `tags`): formda o parçanın ayrı bir kutusu yoktur (`toWholeField`).

Dil işareti: `translations.<dil>.*` ve `metrics.<n>.label.<dil>` yolları o dili işaretler; `year`, `visual` gibi ortak alanlar hiçbir dili işaretlemez.

## Kod üzerinden açıklama
```ts
if (content !== undefined && isEmpty(valueAt(content, path))) return "required";
```

"Zorunlu" kararını **taslağın kendisi** verir: `toFormErrors(error, content)` gönderilen taslağı da alır; `valueAt` hatanın yolundaki değeri bulur (`"metrics.0.label.en"` → `content.metrics[0].label.en`), `isEmpty` boş mu diye bakar (`null`, boşluklardan ibaret metin, boş liste). API'nin cümlesi alana göre değişir: boş metin `"Required"`, boş yıl `"… received null"`, seçilmemiş çizim `"Invalid option: expected one of …"`. Cümleye bakan ilk sürüm sonuncusunu "Geçersiz değer." diye gösteriyordu; uçtan uca ekran kontrolünde yakalandı. Taslak verilmezse eski kural (cümleye bakmak) yedek olarak çalışır.

**Fabrika fonksiyonu (factory):** `validationKeyFor(content)` taslağı hatırlayan bir fonksiyon döndürür (**closure**); `collect` her hata için onu çağırır.

```ts
return path.startsWith("content.") ? path.slice("content.".length) : path;
```
API yolu istek gövdesine göre yazabilir (`content.translations.en.title`); form yolları içeriğe göredir (`translations.en.title`).

## Phase 7d–7e: kişisel site
Yetkinlik listesindeki (`items`) hata bütün alanda gösterilir.

## Kullanılan kavramlar
- **Error mapping**, **mesaj anahtarı / i18n ayrımı**, **type narrowing** (`instanceof ApiError`).

## Bağlantılı dosyalar
- `src/lib/api-client.ts` (`ApiError`), `src/messages/admin.tr.json` (`errors`), `formErrors.test.ts`
