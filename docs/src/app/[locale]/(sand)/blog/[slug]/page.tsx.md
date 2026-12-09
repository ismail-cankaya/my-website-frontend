# `src/app/[locale]/(sand)/blog/[slug]/page.tsx`

> **Özet:** Blog yazısı sayfası: `/tr/blog/<slug>`, `/en/blog/<slug>`, kum temalı.

## Ne işe yarar?
Karar 005: yazı detayları okuma rahatlığı için açık kum zemindedir; bu yüzden `(sand)` grubundadır. Liste sayfası (`(navy)/blog`) ve detay aynı `/blog` adres önekini paylaşır ama farklı gruplardadır. Route grupları adrese yansımadığı için bu mümkündür; çakışan tek bir adres olmadığı sürece Next.js ikisini birlikte kabul eder.

## Kod üzerinden açıklama
```tsx
export const instant = false;
```
Sayfanın her parçası slug'a bağlıdır, önceden gösterilebilecek ortak bir iskelet yoktur. Next.js 16'nın "anında geçiş" kontrolü bu sayfa için kapatılır (proje detayıyla aynı karar, Phase 3a).

```tsx
export const generateStaticParams = getArticleStaticParams;
```
Bütün yazıların bütün slug'larıyla sayfalar derlemede üretilir; yanlış adresler gerçek 307 ile yönlendirilir (`articleRoute.ts`).

```tsx
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <ArticlePage type="blog" slug={slug} />;
}
```
- `PageProps<"/[locale]/blog/[slug]">`: Next.js'in ürettiği tip; `params` içinde `slug` olduğu bilinir.
- `params` bir Promise'tir (Next.js 15+); `await` ile açılır.
- Bütün iş `ArticlePage`'dedir; haber sayfası aynı bileşeni `type="news"` ile çizer.

## Kullanılan kavramlar
- **Dynamic routes (`[slug]`)**, **Route groups**, **generateStaticParams**, **Async params**

## Bağlantılı dosyalar
- `src/features/posts/components/ArticlePage.tsx`, `src/features/posts/articleRoute.ts`, `../../news/[slug]/page.tsx`, `../../not-found.tsx`
