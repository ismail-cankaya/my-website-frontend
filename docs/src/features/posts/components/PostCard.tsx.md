# `src/features/posts/components/PostCard.tsx`

> **Özet:** "Diğer yazılar" için yalnızca metinden oluşan kart: tür · tarih, başlık, özet ve "Oku →".

## Kod üzerinden açıklama
```tsx
<Link href={getPostHref(post.type, post.slug)} className={styles.card}>
```
Kartın tamamı tek bağlantıdır (**block link**); tıklanabilir alan büyüktür ve klavyede tek Tab durağıdır. Adres yazının türüne göre `/blog/...` veya `/haberler/...` olur.

```tsx
<p className="eyebrow muted">
  {t(`types.${post.type}`)} · <time dateTime={post.publishedAt}>...</time>
</p>
<h3 className="h4">{post.title}</h3>
```
Başlık HTML'de `h3`'tür ("Diğer yazılar" `h2`'sinin altında), görünüşte `h4` boyutundadır.

```tsx
<span className={styles.arrow} aria-hidden="true">→</span>
```
Ok süstür; ekran okuyucu "Oku, sağ ok" demesin diye gizlenir.

## Kullanılan kavramlar
- **Block link pattern**, **Heading hierarchy**, **`aria-hidden` ile süs gizleme**

## Bağlantılı dosyalar
- `PostCard.module.css`, `../paths.ts`, `RelatedPosts.tsx`
