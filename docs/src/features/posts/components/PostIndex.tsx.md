# `src/features/posts/components/PostIndex.tsx`

> **Özet:** Blog ve haber liste sayfalarının gövdesi: en yeni yazı büyük, diğerleri altında satır olarak.

## Kod üzerinden açıklama
```tsx
const [newestPost, ...olderPosts] = await getPosts(locale, type);

if (!newestPost) return null;
```
**Array destructuring + rest:** dizinin ilk elemanı ayrı bir değişkene, kalanlar başka bir diziye alınır. Hiç yazı yoksa (henüz haber yayımlanmamışsa) bölüm hiç çizilmez.

```tsx
{olderPosts.length > 0 && (
  <Container className={styles.list}>
    <PostList posts={olderPosts} label={t("listLabel")} headingLevel="h2" />
  </Container>
)}
```
Tek bir yazı varsa boş bir liste ve çizgi çizilmez. Satır başlıkları `h2`'dir: hemen sayfa başlığının altındadırlar.

Bileşen **async**'tir: veriyi kendisi ister (`getLocale`, `getPosts`). Sayfa dosyası yalnızca `<PostIndex type="blog" />` yazar.

## Phase 7d–7e: kişisel site
Yazı yoksa kısa bir cümle gösterilir.

## Phase 7g: arama, etiketler, RSS
Blog listesi `PostExplorer` ile sarılır; haberler sarılmaz.

## Kullanılan kavramlar
- **Array destructuring, rest element**, **Async Server Component**, **Conditional rendering**

## Bağlantılı dosyalar
- `PostIndex.module.css`, `PostHighlight.tsx`, `PostList.tsx`, `../api.ts`
- `src/app/[locale]/(navy)/blog/page.tsx`, `src/app/[locale]/(navy)/news/page.tsx`
