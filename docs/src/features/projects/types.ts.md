# `src/features/projects/types.ts`

> **Özet:** Bir projenin veri şeklini tanımlar: hangi alanları var, hangileri dile göre değişir. Sahte veri, API ve bileşenler bu sözleşmeye uyar.

## Ne işe yarar?
Önce veri şekli (tip) yazılır, sonra bu şekle uyan veriler. Buna **Contract-first** (önce sözleşme) yaklaşımı denir. Phase 4'te backend aynı şekli döndürecek; Phase 7'de sahte veri API ile değiştirildiğinde bileşenler hiç değişmeyecek.

## Tipler
| Tip | Anlamı |
|---|---|
| `ProjectMetric` | Sonuç rakamı: değer, biçim (`percent`...), basamak, etiket |
| `ProjectTranslation` | Dile göre değişen her şey: **slug**, başlık, kategori, özet, sorun/çözüm/sonuç, rakamlar |
| `Project` | Saklandığı hali: ortak alanlar + her dil için bir çeviri |
| `LocalizedProject` | Bileşenlere giden hali: tek dile indirilmiş + `slugs` (iki dilin adresi) |

## Kod üzerinden açıklama
```ts
translations: Record<AppLocale, ProjectTranslation>;
```
`Record<Anahtar, Değer>` "her anahtar için bir değer olan nesne" demektir. Anahtar `"tr" | "en"` olduğu için TypeScript iki dilin de yazılmasını zorunlu kılar. Bir çeviri unutulursa derleme hata verir.

```ts
export type LocalizedProject = Omit<Project, "translations"> &
  ProjectTranslation & { slugs: Record<AppLocale, string> };
```
- `Omit<Project, "translations">`: projeden `translations` alanını çıkar.
- `&` (**intersection type**): iki tipin alanlarını birleştir.
- Sonuç: `project.title` doğrudan okunur, `project.translations.tr.title` değil.
- `slugs` dil değiştirici ve `hreflang` için iki dilin adresini taşır.

**Slug neden çeviride?** Karar B: her dilin kendi adresi var (`gorev-takibi` / `task-tracker`). Backend'de bu, `project_translations` tablosunda `(locale, slug)` benzersiz alanı olarak tutulacak (`my-website-docs/architecture.md`).

## Kullanılan kavramlar
- **Contract-first design**
- **Utility types:** `Record`, `Omit`; **Intersection types**
- **Type-only import:** `import type` derlemede tamamen silinir, çalışan koda yük eklemez.

## Bağlantılı dosyalar
- `mock-data.ts`, `api.ts`, `components/*`
- `src/components/ui/ProductMock.tsx`: `visual` alanının tipi

## Dikkat
- Bu dosya değişirse backend sözleşmesi de değişmiş olur; `architecture.md`'deki veri modeli birlikte güncellenmelidir.
