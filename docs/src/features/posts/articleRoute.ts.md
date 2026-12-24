# `src/features/posts/articleRoute.ts`

> **Özet:** Blog ve haber makale sayfalarının ortak sayfa ayarları: hangi sayfaların önceden üretileceği ve sayfa başlığı / hreflang bilgileri.

## Ne işe yarar?
`/blog/[slug]` ve `/haberler/[slug]` iki ayrı route dosyasıdır ama aynı işi yapar. Ortak kısımlar burada yazılır; route dosyaları yalnızca türü (`"blog"` / `"news"`) verir. Aynı kodun iki yerde kopyalanıp zamanla ayrışması önlenir (**DRY**).

## Kod üzerinden açıklama
```ts
export async function getArticleStaticParams() {
  return toSlugParams(await getAllPostSlugs());
}
```
Her iki sayfa da **bütün** slug'larla (iki dil, iki tür; API'den) önceden üretilir. Hiç yazı yoksa `toSlugParams` tek bir yer tutucu verir (Cache Components boş listeyle derlemeyi durdurur). Derlemeden sonra yayınlanan yazının sayfası ilk ziyarette üretilir ve saklanır. Gerçek sayfa olmayan birleşimler (ör. `/tr/blog/saha-ekibi-yeni-surum`) yalnızca yönlendirme yapar. Yönlendirme derlemede belirlendiği için gerçek bir **HTTP 307** olur; istek anında belirlenseydi Cache Components akışı içinde 200 olarak gelirdi (Phase 3a notları).

```ts
alternates: buildAlternates(locale, (language) => getPostHref(post.type, post.slugs[language])),
```
`canonical` ve `hreflang` bağlantıları her dilin **kendi slug'ını** gösterir: `/tr/blog/monolitten-...` ↔ `/en/blog/from-monolith-...`. Adres yazının gerçek adresi değilse (başka dil ya da tür; sayfa zaten yönlendirir) meta bilgisi boş döner.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır.

## Kullanılan kavramlar
- **generateStaticParams**, **Metadata API**, **hreflang / canonical**, **DRY**

## Bağlantılı dosyalar
- `src/app/[locale]/(sand)/blog/[slug]/page.tsx`, `src/app/[locale]/(sand)/news/[slug]/page.tsx`
- `api.ts`, `paths.ts`, `src/lib/i18n/alternates.ts`
