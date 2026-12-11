# `src/lib/api-client.test.ts`

> **Özet:** `requestJson`, `requestPage` ve `getApiUrl`'in birim testleri. `fetch` sahtesiyle (`vi.stubGlobal`) API'nin her yanıt türü taklit edilir.

## Testler
| Test | Beklenen |
|---|---|
| `200 { data }` | `data` döner |
| `204` | `undefined` |
| `409` API hata gövdesiyle | `ApiError`: `status 409`, `code "SLUG_TAKEN"`, `details` aynen |
| JSON olmayan `500` | `ApiError`: `code "UNKNOWN"`, `details: []` |
| `fetch` atar | `ApiError`: `status 0`, `code "NETWORK_ERROR"` |
| gövdeli `POST` | `Content-Type: application/json`, `cache: "no-store"` |
| `requestPage`: `200 { data, meta }` | `{ data, meta }` birlikte döner |
| `requestPage`: `401` | aynı `ApiError` |
| `API_URL="http://api.internal:4000/"` | `http://api.internal:4000` (sondaki `/` atılır) |
| `API_URL` yok | `http://localhost:4000` |

## Kod üzerinden açıklama
```ts
vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => { … })
```
Sahte `fetch`'in tipi açıkça verilir; böylece test, sahteye hangi `init` ile çağrıldığını tip hatası olmadan okuyabilir. `vi.stubGlobal` gerçek `fetch`'i geçici olarak değiştirir, `afterEach`'teki `vi.unstubAllGlobals()` geri koyar. `vi.stubEnv` ortam değişkenleri için aynısını yapar.

`catchError` yardımcısı, sözün **reddedildiğini** ve reddin bir `ApiError` olduğunu garanti eder; istek beklenmedik biçimde başarılı olursa test düşer.

## Kullanılan kavramlar
- **Test double / stub:** gerçek ağın yerine geçen sahte `fetch`.

## Bağlantılı dosyalar
- `api-client.ts`
