# `src/features/posts/components/ArticlePage.tsx`

> **Özet:** Bir blog veya haber makalesi sayfasının tamamı: yazıyı bulur, yanlış adresi yönlendirir, yoksa 404 verir, varsa bütün bölümleri çizer.

## Ne işe yarar?
`/blog/[slug]` ve `/haberler/[slug]` route dosyaları bu bileşeni çizer; iki sayfa asla birbirinden farklılaşmaz. Route dosyaları ince kalır (`architecture.md`).

## Kod üzerinden açıklama
```tsx
const post = await getPost(locale, slug);

if (!post) notFound();

if (post.type !== type || post.slug !== slug) {
  redirect({ href: getPostHref(post.type, post.slug), locale });
}
```
API slug'ı her dilde ve her türde tanır; yazı bu sayfanın dilinde, kendi türü ve bu dildeki slug'ıyla gelir. Üç durum:
1. Hiçbir yazı bu slug'ı bilmiyor → **404**, kum temalı `(sand)/not-found.tsx`.
2. Slug başka dilin (dil değiştirici slug'ı korur: `/en/blog/monolitten-...`) veya yazı başka türün → yazının gerçek adresine **yönlendirme**.
3. Yazı bu dilde ve bu türde → sayfa çizilir.

`redirect` ve `notFound` fonksiyonları **hata fırlatarak** çalışır (throw); sonraki satırlar çalışmaz. Bu yüzden `notFound()`'dan sonra `post`'un var olduğu bilinir.

```tsx
<ReadingProgress />
<article>
  <ArticleHeader post={post} />
  <ArticleCover post={post} />
  <ArticleBody body={post.body} />
  <ArticleTags tags={post.tags} />
</article>
<RelatedPosts posts={relatedPosts} />
```
`<article>`: kendi başına anlamı olan içerik (paylaşılabilir bir yazı). "Diğer yazılar" yazının parçası değildir, bu yüzden dışındadır.

## Phase 7g: arama, etiketler, RSS
Etiketlere yazı türü verilir.

## Phase 8: SEO ve erişilebilirlik
`ArticleJsonLd` eklendi.

## Kullanılan kavramlar
- **Async Server Component**, **Control flow by throwing (redirect/notFound)**, **Semantic HTML: `<article>`**, **DRY**

## Bağlantılı dosyalar
- `../api.ts`, `../paths.ts`, `../articleRoute.ts`, `src/app/[locale]/(sand)/blog/[slug]/page.tsx`, `src/app/[locale]/(sand)/not-found.tsx`
