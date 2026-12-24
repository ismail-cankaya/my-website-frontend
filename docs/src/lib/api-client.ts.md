# `src/lib/api-client.ts`

> **Özet:** API'ye giden her isteğin geçtiği tek `fetch` sarmalayıcısı. Başarılı yanıttan `data`'yı çıkarır; hata yanıtını kodu, mesajı ve alan ayrıntılarıyla bir `ApiError`'a çevirir. Ayrıca Next.js sunucusunun API'ye hangi adresten gideceğini (`getApiUrl`) söyler.

## Ne işe yarar?
Mimari kuralı (`architecture.md`): bileşenler `fetch` çağırmaz; `features/*/…Api.ts` fonksiyonlarını kullanır, onlar da bu dosyayı. Böylece "yanıt nasıl okunur, hata nasıl anlaşılır" tek yerde yazılır. Admin paneli (Phase 6) ve sitenin herkese açık sayfaları (Phase 7a, `features/*/api.ts` → `public-api.ts`) kullanır. İçindeki `cache: "no-store"` Next.js'in `fetch` önbelleğini kapatır; sitenin önbelleği bir üst katmanda, `"use cache"` fonksiyonlarındadır.

API'nin yanıt biçimi (backend sözleşmesi):
- başarı: `{ "data": … }`; sayfalı liste: `{ "data": [...], "meta": { "page", "pageSize", "total" } }`; içeriksiz başarı: `204`
- hata: `{ "error": { "code": "SLUG_TAKEN", "message": "…", "details": [{ "path": "translations.en.slug", "message": "…" }] } }`

## Nasıl çalışır? (adım adım)
1. `requestJson(url, init)` isteği gönderir: gövde varsa `Content-Type: application/json` ekler, önbelleği kapatır (`cache: "no-store"`).
2. `fetch` hiç yanıt alamazsa (ağ kopuk, sunucu kapalı) → `ApiError(status 0, "NETWORK_ERROR")`.
3. Yanıt `2xx` değilse gövde okunur: API'nin hata biçimindeyse kod/mesaj/ayrıntılar alınır; değilse (ör. Next'in kendi `500` sayfası) `"UNKNOWN"`.
4. `204` → `undefined`. Diğer başarılar → gövdedeki `data`.
5. `requestPage(url)` aynı yoldan gider ama `data` ile birlikte `meta`'yı da döndürür (`PageMeta`: sayfa, sayfa boyu, toplam). Admin yazı listesi bunu kullanır (Phase 6b). İkisi de iç fonksiyon `requestBody`'yi çağırır: gönderme ve hata okuma tek yerde kalır.

## Kod üzerinden açıklama
```ts
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: ApiErrorDetail[];
```
Kendi hata sınıfımız. Çağıran kod `error instanceof ApiError` ile tanır ve `code`'a göre karar verir (ör. `EDIT_CONFLICT` → çakışma diyaloğu). `details` her zaman bir dizi (boş olabilir), böylece kullanan kod `undefined` kontrolü yapmaz.

```ts
function isErrorBody(value: unknown): value is ErrorBody {
```
**Type guard** (tip koruyucu): `unknown` gelen gövdenin gerçekten hata biçiminde olup olmadığını çalışma anında denetler; `true` dönerse TypeScript o değeri `ErrorBody` olarak bilir. `any` kullanmadan dışarıdan gelen veriyi güvenle okumanın yolu.

```ts
export function getApiUrl(): string {
  const url = process.env.API_URL ?? LOCAL_API_URL;
```
Next.js **sunucusunun** API'ye gideceği adres. Tarayıcı bunu hiç kullanmaz; o, sitenin kendi `/api/v1`'ine gider (`next.config.ts` → `rewrites`). Sondaki `/` atılır ki `…:4000//api/v1` gibi çift eğik çizgi oluşmasın.

## Phase 7b: yüklenen görseller
İstek kendi `Content-Type` başlığını verirse korunur: dosya yüklemede gövde JSON değil, dosyanın kendisidir.

## Phase 7c
`requestPage` ek bilgi taşıyan sayfaları da okur (`Meta` türü): gelen kutusu okunmamış sayısını da döndürür.

## Kullanılan kavramlar
- **Wrapper / Facade:** karmaşık bir şeyi (fetch + yanıt okuma) tek, basit bir fonksiyonun arkasına saklamak.
- **Custom error class:** hatanın türünü ve ek bilgisini taşıyan kendi sınıfımız.
- **Type guard:** `value is T` dönen kontrol fonksiyonu.

## Bağlantılı dosyalar
- `src/features/admin/browserApi.ts`, `src/features/admin/serverApi.ts`: kullananlar
- `next.config.ts`: `getApiUrl()` ile `rewrites` hedefini kurar
- `api-client.test.ts`: testleri

## Dikkat / sık yapılan hatalar
- `requestJson<T>`'deki `T` bir **söz**dür, kontrol değil: gövdenin gerçekten o şekilde olduğu denetlenmez. API'yi biz yazdığımız ve tipleri birebir yansıttığımız için kabul edildi.
