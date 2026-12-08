# `src/app/[locale]/(sand)/news/[slug]/page.tsx`

> **Özet:** Haber sayfası: `/tr/haberler/<slug>`, `/en/news/<slug>`, kum temalı.

## Ne işe yarar?
Blog yazısı sayfasının ikizidir; tek fark `type="news"`. Bir blog yazısının slug'ı bu adreste açılırsa (`/tr/haberler/monolitten-...`), `ArticlePage` ziyaretçiyi blog adresine yönlendirir.

## Kod üzerinden açıklama
```tsx
export async function generateMetadata({ params }: NewsPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getArticleMetadata("news", slug);
}
```
Başlık, açıklama ve her dilin kendi slug'ıyla `hreflang` bağlantıları ortak fonksiyondan gelir.

## Kullanılan kavramlar
- **Dynamic routes**, **DRY (ortak route fonksiyonları)**

## Bağlantılı dosyalar
- `../../blog/[slug]/page.tsx`, `src/features/posts/articleRoute.ts`, `src/features/posts/components/ArticlePage.tsx`
