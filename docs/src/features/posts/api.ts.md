# `src/features/posts/api.ts`

> **Özet:** Yazı verisinin tek kapısı (Facade): listeler, son yazılar, tek yazı ve ilgili yazılar. Veri backend'in herkese açık uçlarından (`GET /api/v1/posts`, `/posts/:slug`) gelir ve en çok bir saat önbellekte kalır.

## Ne işe yarar?
Bileşenler yazıları yalnızca buradan ister; verinin nereden geldiğini bilmezler. Phase 7a'da sahte veriden API'ye geçildi; bileşenler değişmedi. Yapı ve önbellek düzeni `features/projects/api.ts` ile aynıdır (`"use cache"`, `cacheLife("hours")`, `cacheTag("posts")`; ayrıntı orada).

| Fonksiyon | Ne döndürür |
|---|---|
| `getPosts(locale, type?)` | Yayındaki bütün yazılar ya da bir tür, en yeni üstte (`PostSummary[]`, gövdesiz) |
| `getLatestPosts(locale, limit = 3)` | En yeni N yazı |
| `getPost(locale, slug)` | Slug'a (herhangi bir dil, herhangi bir tür) ait yazı, `locale` dilinde, gövde ve okuma süresiyle; ya da `null` |
| `getRelatedPosts(locale, currentId, limit = 2)` | Bu yazı dışındaki en yeni yazılar |
| `getAllPostSlugs()` | Bütün yazıların bütün dillerdeki slug'ları (`generateStaticParams`) |

## Kod üzerinden açıklama
```ts
for (let page = 1; hasMore; page += 1) {
  const { data, meta } = await requestPage<PostSummary>(getPostsPageUrl(locale, type, page));
  posts.push(...data);
  hasMore = data.length > 0 && posts.length < meta.total;
}
```
API listeleri sayfa sayfa gönderir (en çok 50); sitenin listeleri bütün yazıları gösterir, bu yüzden sayfalar sırayla okunur. Boş bir sayfa gelirse, `total` ne derse desin durulur: sonsuz döngüye girilmez. Sonuç tek bir önbellek kaydıdır.

```ts
const post = await requestJson<PostAnswer>(publicApiUrl(path, { locale }));
return { ...post, readingMinutes: getReadingMinutes(post.body) };
```
Okuma süresi API'de değil, sitede gövdeden hesaplanır (`readingTime.ts`).

**Yanlış adres:** API slug'ı her dilde ve her türde tanır; cevap yazının kendi `type`'ını ve `locale` dilindeki `slug`'ını taşır. `ArticlePage` bunlar adresle uyuşmazsa doğru adrese yönlendirir (`/tr/haberler/<blog-slug>` → `/tr/blog/<blog-slug>`). Eski `findPostAddress` bu yüzden kalktı.

`getLatestPosts` ve `getRelatedPosts` API'ye ayrıca gitmez: önbellekteki `getPosts` sonucunu keser.

## Kullanılan kavramlar
- **Facade Pattern**, **Cache Components** (`use cache`), **on-demand revalidation**, **pagination** (sayfalı okuma).

## Bağlantılı dosyalar
- `types.ts`, `readingTime.ts`, `articleRoute.ts`, `components/ArticlePage.tsx`, `api.test.ts`
- `src/lib/public-api.ts`, `src/lib/content-cache.ts`, `src/app/admin/site-content/route.ts`
