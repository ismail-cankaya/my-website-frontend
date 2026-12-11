# `src/features/admin/projectForm.ts`

> **Özet:** Proje formunun içeriğini değiştiren saf fonksiyonlar: bir dildeki metni güncelle (başlıkla birlikte adres önerisi), metrik ekle/sil/taşı. Bütün formlarda ortak olan adres önerisi ve içerik karşılaştırması `draftForm.ts`'tedir.

## Ne işe yarar?
Formun bütün içeriği tek bir değerdir (`ProjectDraftContent`). Bu fonksiyonlar onu **değiştirmez**, değişmiş bir **kopyasını** döndürür (**immutable update**). React bir değerin değiştiğini referansı değişince anlar; kopya döndürmek bu yüzden gereklidir. Fonksiyonlar React'ten bağımsız olduğu için kolayca test edilir.

## Fonksiyonlar
| Fonksiyon | Ne yapar |
|---|---|
| `updateTranslation(content, locale, field, value)` | Bir dildeki bir alanı değiştirir; alan başlıksa adresi de önerir (`suggestSlug`, `draftForm.ts`). |
| `addMetric(content)` | Boş bir metrik ekler (`value: null`, `format: "number"`); 6'da durur. |
| `removeMetric(content, index)` | Bir metriği çıkarır. |
| `moveMetric(content, index, -1 \| 1)` | Metriği bir üste/alta taşır; sınırdaysa aynı nesneyi döndürür. |

## Kullanılan kavramlar
- **Pure function**, **immutable update**.

## Bağlantılı dosyalar
- `draftForm.ts`, `types.ts`, `components/ProjectEditor.tsx`, `projectForm.test.ts`
