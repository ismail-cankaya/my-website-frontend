# `src/features/posts/components/PostRow.tsx`

> **Özet:** Yazı listesinin bir satırı: tarih · başlık · tür →. Satırın tamamı tek bağlantıdır.

## Ne işe yarar?
Prototip V2'deki "Son yazılar" görünümüdür. Ana sayfada (`LatestPosts`) ve blog/haber listelerinde (`PostIndex`) kullanılır.

## Kod üzerinden açıklama
```tsx
type PostRowProps = {
  post: LocalizedPost;
  headingLevel?: "h2" | "h3";
};
```
Başlık seviyesi dışarıdan verilir: ana sayfada "Son yazılar" `h2`'sinin altında `h3`, liste sayfasında doğrudan sayfa başlığının altında `h2`. Ekran okuyucu kullanıcıları başlıklar arasında atlayarak gezinir; sıranın doğru olması önemlidir.

```tsx
<Link href={getPostHref(post.type, post.slug)} className={styles.row}>
  <time dateTime={post.publishedAt} className="small muted">{formatDate(post.publishedAt, locale)}</time>
  <Heading className={styles.title}>{post.title}</Heading>
  <span className={styles.type}>{t(`types.${post.type}`)} ...</span>
</Link>
```
- `getPostHref`: blog yazısı `/blog/...`, haber `/haberler/...` adresine gider.
- `useLocale()` + `formatDate`: tarih dile göre yazılır. Bileşen sunucuda çalışır; next-intl'in `useLocale`/`useTranslations` kancaları sunucu bileşenlerinde de kullanılabilir.

## Kullanılan kavramlar
- **Block link pattern**, **Heading hierarchy**, **Props ile esneklik**

## Bağlantılı dosyalar
- `PostRow.module.css`, `PostList.tsx`, `../paths.ts`, `src/lib/format/formatDate.ts`
