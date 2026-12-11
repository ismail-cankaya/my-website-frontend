# `src/features/admin/projectForm.ts`

> **Özet:** Proje formunun içeriğini değiştiren saf fonksiyonlar: bir dildeki metni güncelle (başlıkla birlikte adres önerisi), metrik ekle/sil/taşı, iki içerik aynı mı?

## Ne işe yarar?
Formun bütün içeriği tek bir değerdir (`ProjectDraftContent`). Bu fonksiyonlar onu **değiştirmez**, değişmiş bir **kopyasını** döndürür (**immutable update**). React bir değerin değiştiğini referansı değişince anlar; kopya döndürmek bu yüzden gereklidir. Fonksiyonlar React'ten bağımsız olduğu için kolayca test edilir.

## Fonksiyonlar
| Fonksiyon | Ne yapar |
|---|---|
| `suggestSlug({ previousTitle, title, slug })` | Adres boşsa ya da eski başlıktan üretilmişse (admin elle değiştirmemişse) yeni başlıktan üretir; aksi hâlde adresi olduğu gibi bırakır. |
| `updateTranslation(content, locale, field, value)` | Bir dildeki bir alanı değiştirir; alan başlıksa adresi de önerir. |
| `addMetric(content)` | Boş bir metrik ekler (`value: null`, `format: "number"`); 6'da durur. |
| `removeMetric(content, index)` | Bir metriği çıkarır. |
| `moveMetric(content, index, -1 \| 1)` | Metriği bir üste/alta taşır; sınırdaysa aynı nesneyi döndürür. |
| `isSameContent(a, b)` | İki içerik aynı değerleri mi taşıyor? (Kaydedilmemiş değişiklik var mı sorusu.) |

## Kod üzerinden açıklama
```ts
const followsTitle = slug === "" || slug === slugify(previousTitle);
return followsTitle ? slugify(title) : slug;
```
"Öneri durur" kuralı ayrı bir bayrak tutmadan çalışır: adres hâlâ eski başlıktan türetilmiş hâliyle aynıysa admin ona dokunmamıştır.

```ts
function isSameValue(first: Json, second: Json): boolean { … }
```
**Deep equality (derin eşitlik):** nesneler alan alan, diziler sıra sıra karşılaştırılır. `JSON.stringify` ile karşılaştırma yetmez: API'nin cevabı anahtarları başka sırada yazabilir, o zaman aynı içerik "değişmiş" görünürdü. Bu fonksiyon anahtar sırasına bakmaz.

## Kullanılan kavramlar
- **Pure function**, **immutable update**, **deep equality**.

## Bağlantılı dosyalar
- `slugify.ts`, `types.ts`, `components/ProjectEditor.tsx`, `projectForm.test.ts`
