# `src/features/projects/types.ts`

> **Özet:** Bir projenin veri şeklini tanımlar: hangi alanları var, hangileri dile göre değişir. API'nin herkese açık uçları ve bileşenler bu sözleşmeye uyar.

## Ne işe yarar?
Önce veri şekli (tip) yazılır, sonra bu şekle uyan veriler. Buna **Contract-first** (önce sözleşme) yaklaşımı denir. Site Phase 3'ten 7a'ya kadar bu şekildeki sahte veriyle çalıştı; Phase 7a'da veri API'ye geçtiğinde bileşenler hiç değişmedi. Backend'in karşılığı: `src/modules/projects/projects.types.ts`.

## Tipler
| Tip | Anlamı |
|---|---|
| `ProjectMetric` | Sonuç rakamı: değer, biçim (`percent`...), basamak, etiket |
| `ProjectTranslation` | Dile göre değişen her şey: **slug**, başlık, kategori, özet, sorun/çözüm/sonuç, rakamlar |
| `ProjectSharedFields` | Her dilde aynı olanlar: id, yıl, teknolojiler, öne çıkan, sıra, görsel |
| `LocalizedProject` | API'nin gönderdiği ve bileşenlere giden hali: ortak alanlar + tek dilin çevirisi + `slugs` (iki dilin adresi) |

## Kod üzerinden açıklama
```ts
export type LocalizedProject = ProjectSharedFields &
  ProjectTranslation & { slugs: Record<AppLocale, string> };
```
- `&` (**intersection type**): tiplerin alanlarını birleştir.
- Sonuç: `project.title` doğrudan okunur, `project.translations.tr.title` değil.
- `slugs` dil değiştirici ve `hreflang` için iki dilin adresini taşır. `Record<AppLocale, string>`: "her dil için bir değer"; anahtar `"tr" | "en"` olduğu için iki dil de zorunludur.

**Slug neden çeviride?** Karar B: her dilin kendi adresi var (`gorev-takibi` / `task-tracker`). Backend'de bu, `project_translations` tablosunda `(locale, slug)` benzersiz alanı olarak tutulur (`my-website-docs/architecture.md`).

## Phase 7b: yüklenen görseller
`image`, `imageAlt` ve `links` alanları eklendi (backend sözleşmesiyle aynı).

## Kullanılan kavramlar
- **Contract-first design**
- **Utility types:** `Record`; **Intersection types**
- **Type-only import:** `import type` derlemede tamamen silinir, çalışan koda yük eklemez.

## Bağlantılı dosyalar
- `api.ts`, `components/*`
- `src/components/ui/ProductMock.tsx`: `visual` alanının tipi

## Dikkat
- Bu dosya değişirse backend sözleşmesi de değişmiş olur; `architecture.md`'deki veri modeli birlikte güncellenmelidir.
