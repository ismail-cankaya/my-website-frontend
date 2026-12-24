# `src/features/posts/components/PostHighlight.tsx`

> **Özet:** Liste sayfasının en üstündeki en yeni yazı: bir yanda metin, öbür yanda kapak çizimi, bir panel içinde.

## Ne işe yarar?
Liste sayfası düz bir satır dizisi olsa monoton görünürdü ("sade ama monoton değil"). En yeni yazı daha büyük gösterilir; geri kalanlar satır olarak altında gelir.

## Kod üzerinden açıklama
```tsx
<Panel tone="raised" className={styles.panel}>
  <Link href={getPostHref(post.type, post.slug)} className={styles.link}>
    <div className={styles.text}> ... <h2 className={`h2 ${styles.title}`}>{post.title}</h2> ... </div>
    <ProductMock variant={post.cover} className={styles.visual} />
  </Link>
</Panel>
```
- Panel `raised` tonundadır: lacivert sayfadan bir ton açık, yeni bir zemin değil (Karar 005).
- Bağlantı panelin içindedir; panel kenar boşlukları tıklanabilir alana dahil değildir.
- Başlık `h2`: sayfanın `h1`'i liste başlığıdır.

## Phase 7b: yüklenen görseller
Kapak: yüklenen görsel, yoksa çizim.

## Kullanılan kavramlar
- **Visual hierarchy (görsel hiyerarşi)**, **Block link pattern**, **Composition**

## Bağlantılı dosyalar
- `PostHighlight.module.css`, `PostIndex.tsx`, `src/components/ui/Panel.tsx`
