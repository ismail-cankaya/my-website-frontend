# `src/features/projects/mock-data.ts`

> **Özet:** API hazır olana kadar kullanılan dört sahte proje, Türkçe ve İngilizce metinleriyle.

## Ne işe yarar?
Sayfaları gerçek içerik varmış gibi tasarlayıp test edebilmek için. Veri tam olarak `types.ts`'teki `Project` şeklindedir; Phase 7'de aynı şekil API'den gelecek.

| id | TR slug | EN slug | Öne çıkan | Görsel |
|---|---|---|---|---|
| task-tracker | gorev-takibi | task-tracker | evet | dashboard |
| field-crew | saha-ekibi | field-crew | evet | grid |
| deploy-tool | dagitim-araci | deploy-tool | evet | code |
| report-hub | rapor-merkezi | report-hub | hayır | chart |

## Kod üzerinden açıklama
```ts
export const MOCK_PROJECTS: Project[] = [ ... ];
```
Dizinin tipi açıkça `Project[]` yazılmıştır. Bir alan eksik ya da yanlış tipteyse (örneğin `year: "2026"`) TypeScript hemen hata verir.

```ts
{ value: 99.9, format: "percent", decimals: 1, label: "veri doğruluğu" }
```
Rakamlar sayı olarak saklanır, metin olarak değil. Böylece sayaç onları 0'dan sayabilir ve her dil kendi biçiminde yazabilir.

## Kullanılan kavramlar
- **Mock data / Fixture:** Gerçeğin yerine geçen, şekli gerçekle aynı sahte veri.

## Bağlantılı dosyalar
- `api.ts`: bu dosyayı okuyan tek yer
- `types.ts`

## Dikkat
- Bileşenler bu dosyayı **doğrudan import etmez**, her zaman `api.ts` üzerinden okur. Aksi halde Phase 7'de her bileşeni tek tek değiştirmek gerekir.
- Slug'lar küçük harf, ASCII ve tire ile yazılır; iki dilde aynı projenin slug'ı aynı olabilir ama farklı projelerinki çakışmamalıdır.
