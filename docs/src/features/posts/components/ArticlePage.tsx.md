# `src/features/posts/components/ArticlePage.tsx`

> **Özet:** Bir blog veya haber makalesi sayfasının tamamı: yazıyı bulur, yanlış adresi yönlendirir, yoksa 404 verir, varsa bütün bölümleri çizer.

## Ne işe yarar?
`/blog/[slug]` ve `/haberler/[slug]` route dosyaları bu bileşeni çizer; iki sayfa asla birbirinden farklılaşmaz. Route dosyaları ince kalır (`architecture.md`).

## Kod üzerinden açıklama
```tsx
const post = await getPost(locale, type, slug);

if (!post) {
  const address = await findPostAddress(locale, slug);
  if (address) {
    redirect({ href: getPostHref(address.type, address.slug), locale });
  }
  notFound();
}
```
Üç durum:
1. Yazı bu dilde ve bu türde var → sayfa çizilir.
2. Slug başka dilin (dil değiştirici slug'ı korur: `/en/blog/monolitten-...`) veya başka türün → yazının gerçek adresine **yönlendirme**.
3. Hiçbir dil bu slug'ı bilmiyor → **404**, kum temalı `(sand)/not-found.tsx`.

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

## Kullanılan kavramlar
- **Async Server Component**, **Control flow by throwing (redirect/notFound)**, **Semantic HTML: `<article>`**, **DRY**

## Bağlantılı dosyalar
- `../api.ts`, `../paths.ts`, `../articleRoute.ts`, `src/app/[locale]/(sand)/blog/[slug]/page.tsx`, `src/app/[locale]/(sand)/not-found.tsx`
