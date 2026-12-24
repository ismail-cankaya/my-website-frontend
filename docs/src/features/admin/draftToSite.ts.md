# `src/features/admin/draftToSite.ts`

> **Özet:** Bir taslağı sitenin bileşenlerinin beklediği şekle çevirir: proje taslağını `LocalizedProject`'e (`toPreviewProject`), yazı taslağını `LocalizedPost`'a (`toPreviewPost`, Phase 6b). Önizleme sayfası taslağı sitedeki görünümüyle göstermek için kullanır.

## Yarım taslak kırılmadan
| Taslakta | Önizlemede |
|---|---|
| `year: null` | bu yıl |
| `visual: null` | `"dashboard"` çizimi |
| `value: null` metrik | gösterilmez |
| `decimals: null` | alan hiç yok (site kendisi karar verir) |
| boş metinler | boş kalır |
| metrik etiketi | seçilen dilden |
| `order` | `0` (önizlemede sıra önemsiz) |
| `slugs` | taslaktaki iki adres (dil düğmesi için) |

## Yazı taslağı (`toPreviewPost`)
| Taslakta | Önizlemede |
|---|---|
| hiç yayınlanmamış (`publishedAt: null`) | `today` (sayfa bugünün tarihini verir) |
| `cover: null` | `"dashboard"` çizimi |
| metinler, etiketler, gövde | seçilen dilden, olduğu gibi |
| `readingMinutes` | gövdeden hesaplanır (`getReadingMinutes`), en az 1 |
| `slugs` | taslaktaki iki adres |

`today` parametre olarak gelir, fonksiyon saati kendisi okumaz: aynı girdi her zaman aynı sonucu verir (**pure function**), test de sabit bir tarihle yazılır.

## Kod üzerinden açıklama
```ts
...(metric.decimals === null ? {} : { decimals: metric.decimals }),
```
**Conditional spread**: alan yalnızca değeri varsa eklenir. Sitenin tipi `decimals?: number` (isteğe bağlı) olduğu için `null` yerine alanın hiç olmaması gerekir.

## Phase 7b: yüklenen görseller
Önizleme görseli ve bağlantıları da taşır.

## Bağlantılı dosyalar
- `src/features/projects/types.ts` (`LocalizedProject`), `src/features/posts/types.ts` (`LocalizedPost`), `src/app/[locale]/(navy)/preview/projects/[id]/page.tsx`, `src/app/[locale]/(sand)/preview/posts/[id]/page.tsx`, `draftToSite.test.ts`
