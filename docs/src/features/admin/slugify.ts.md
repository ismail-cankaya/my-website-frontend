# `src/features/admin/slugify.ts`

> **Özet:** Bir başlıktan web adresi parçası (slug) üretir: "Görev Takibi" → `gorev-takibi`.

## Ne işe yarar?
Projenin sitedeki adresi `/tr/projeler/gorev-takibi` gibidir. Admin başlığı yazarken adres kendiliğinden önerilir (bkz. `projectForm.ts` → `suggestSlug`). Sonuç, API'nin kabul ettiği desene uyar: `^[a-z0-9]+(-[a-z0-9]+)*$` (küçük harf, rakam, aralarda tek tire) ya da boştur.

## Nasıl çalışır? (adım adım)
1. Türkçe harfler elle çevrilir: `ç→c ğ→g ı→i İ→i ö→o ş→s ü→u` (büyükleri de).
2. Küçük harfe çevrilir.
3. Harf ve rakam dışındaki her dizi tek bir `-` olur (`"C# ve .NET -- 2025!"` → `c-ve-net-2025`).
4. Baştaki ve sondaki tireler atılır.
5. En çok 200 karakter; kesilen yerde sonda tire kalırsa o da atılır.

## Kod üzerinden açıklama
```ts
return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, (letter) => TURKISH_LETTERS[letter]);
```
Neden önce Türkçe harfler: JavaScript'in `toLowerCase()`'i `"İ"`yi `"i̇"` (i + üst nokta, iki karakter) yapar; `"ı"` da ASCII'de yoktur. Elle eşleme bu tuzakları baştan önler.

**Regular expression (düzenli ifade):** `/[^a-z0-9]+/g` "a–z ya da 0–9 olmayan bir ya da daha çok karakter" demektir; `g` bütün eşleşmeleri değiştirir.

## Bağlantılı dosyalar
- `projectForm.ts`, `slugify.test.ts`; backend: `projects.draft.schema.ts` (`publishedSlugSchema`)
