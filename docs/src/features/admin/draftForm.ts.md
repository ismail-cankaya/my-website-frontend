# `src/features/admin/draftForm.ts`

> **Özet:** Her taslak formunda (proje, yazı) ortak iki kural: başlıktan **adres önerisi** (`suggestSlug`) ve iki içeriğin aynı değerleri taşıyıp taşımadığı (`isSameContent`, "kaydedilmemiş değişiklik var mı?").

## Fonksiyonlar
| Fonksiyon | Ne yapar |
|---|---|
| `suggestSlug({ previousTitle, title, slug })` | Adres boşsa ya da eski başlıktan üretilmişse (admin elle değiştirmemişse) yeni başlıktan üretir; aksi hâlde adresi olduğu gibi bırakır. |
| `isSameContent(a, b)` | İki içerik aynı değerleri mi taşıyor? Anahtar sırasına bakmaz. |

## Kod üzerinden açıklama
```ts
const followsTitle = slug === "" || slug === slugify(previousTitle);
return followsTitle ? slugify(title) : slug;
```
"Öneri durur" kuralı ayrı bir bayrak tutmadan çalışır: adres hâlâ eski başlıktan türetilmiş hâliyle aynıysa admin ona dokunmamıştır.

```ts
export function isSameContent<Content extends object>(first: Content, second: Content): boolean
```
**Generic** fonksiyon: proje içeriği de yazı içeriği de verilebilir; iki tarafın aynı tipte olması derleyicide denetlenir.

**Deep equality (derin eşitlik):** nesneler alan alan, diziler sıra sıra karşılaştırılır. `JSON.stringify` ile karşılaştırma yetmez: API'nin cevabı anahtarları başka sırada yazabilir, o zaman aynı içerik "değişmiş" görünürdü.

Dikkat: değeri `undefined` olan bir anahtar da anahtar sayılır. Bu yüzden yazı gövdesi karşılaştırılmadan önce normalleştirilir (`postBody.ts`): olmayan alan hiç yazılmaz.

## Kullanılan kavramlar
- **Pure function**, **generics**, **deep equality**.

## Bağlantılı dosyalar
- `slugify.ts`, `projectForm.ts`, `postForm.ts`, `useDraftActions.ts`, `draftForm.test.ts`
