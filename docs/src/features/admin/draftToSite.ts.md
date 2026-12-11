# `src/features/admin/draftToSite.ts`

> **Özet:** Bir taslağı sitenin proje bileşenlerinin beklediği şekle (`LocalizedProject`) çevirir. Önizleme sayfası taslağı sitedeki görünümüyle göstermek için kullanır.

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

## Kod üzerinden açıklama
```ts
...(metric.decimals === null ? {} : { decimals: metric.decimals }),
```
**Conditional spread**: alan yalnızca değeri varsa eklenir. Sitenin tipi `decimals?: number` (isteğe bağlı) olduğu için `null` yerine alanın hiç olmaması gerekir.

## Bağlantılı dosyalar
- `src/features/projects/types.ts` (`LocalizedProject`), `src/app/[locale]/(navy)/preview/projects/[id]/page.tsx`, `draftToSite.test.ts`
