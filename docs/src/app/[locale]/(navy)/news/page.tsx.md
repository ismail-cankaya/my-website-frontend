# `src/app/[locale]/(navy)/news/page.tsx`

> **Özet:** Haber liste sayfası: `/tr/haberler`, `/en/news`.

## Ne işe yarar?
Klasör adı İngilizcedir (`news`, iç ad); ziyaretçinin gördüğü Türkçe adres `/haberler`, `routing.ts`'teki `pathnames` tablosundan gelir. `/tr/news` yazılırsa proxy `/tr/haberler`'e yönlendirir.

## Kod üzerinden açıklama
```tsx
<PostsIntro type="news" />
<PostIndex type="news" />
```
Blog sayfasıyla aynı bileşenler; yalnızca tür farklı. Metadata `posts.news` çevirilerinden ve `"/news"` iç adından üretilir.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Localized pathnames**, **Thin pages**, **Metadata API**

## Bağlantılı dosyalar
- `../blog/page.tsx`, `src/lib/i18n/routing.ts`
