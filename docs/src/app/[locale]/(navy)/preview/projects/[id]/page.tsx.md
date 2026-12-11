# `src/app/[locale]/(navy)/preview/projects/[id]/page.tsx`

> **Özet:** `/{tr|en}/preview/projects/<id>`: bir projenin **taslağını** sitenin kendi proje bileşenleriyle, lacivert temada gösterir. Yalnızca giriş yapmış admin görür; arama motorlarına kapalıdır.

## Nasıl çalışır? (adım adım)
1. `proxy.ts` çerezi olmayanı giriş sayfasına yollar (Görev 3).
2. `readProject(id)` admin API'sinden taslağı okur (çerez iletilir). Yoksa `notFound()`; oturum bitmişse `redirect("/admin/login?next=/tr/preview/projects/<id>")`; girişten sonra aynı önizlemeye dönülür.
3. `toPreviewProject` taslağı sitenin şekline çevirir (yarım taslak kırılmaz).
4. `PreviewBanner` (`panel="sand"`) + `ProjectHeader`, `ProjectVisual`, `ProjectStory`, `ProjectResults`. "Sonraki proje" (`NextProject`) yok: taslağın sitede bir sırası yok.
5. Header'daki dil düğmesi aynı adresin öteki diline geçer (`/en/preview/projects/<id>`): `routing.ts`'te bu yol iki dilde aynıdır.
6. `generateMetadata`: başlık projenin o dildeki başlığı (boşsa "Adsız proje"), `robots: noindex, nofollow`.

## Kod üzerinden açıklama
```ts
export const instant = false;
```
Sitenin header'ı (dil düğmesi) adresi `usePathname` ile okur. Bu sayfanın `id`'si derlemede bilinmediği için adres yalnızca istek anında belli olur. `cacheComponents` açıkken Next.js böyle bir okumayı ya `<Suspense>` içinde ya da `instant = false` ile ister. Önizleme her istekte admin için çizilen bir sayfa; önceden hazırlanacak bir iskeleti yok. Bu yüzden sayfanın beklemesine izin verilir (aynı ayar `projects/[slug]` sayfasında da var).

```ts
const readProject = cache(getAdminProject);
```
Başlık ve sayfa aynı taslağı tek istekle alır (**request memoization**).

## Kullanılan kavramlar
- **Draft preview**, **noindex**, **Suspense**, **instant navigation ayarı**, **request memoization**.

## Bağlantılı dosyalar
- `features/admin/draftToSite.ts`, `features/admin/components/PreviewBanner.tsx`, `features/projects/components/*`, `src/proxy.ts`, `src/lib/i18n/routing.ts`
