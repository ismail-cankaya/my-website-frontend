# `src/features/posts/components/PostList.tsx`

> **Özet:** Yazıları ince çizgilerle ayrılmış satırlar olarak listeler; satırlar art arda belirir.

## Kod üzerinden açıklama
```tsx
<ul className={styles.list} aria-label={label}>
  {posts.map((post, index) => (
    <li key={post.id}>
      <Reveal index={index}><PostRow post={post} headingLevel={headingLevel} /></Reveal>
    </li>
  ))}
</ul>
```
- `ul` + `aria-label`: liste bir isimle duyurulur ("Son yazılar, 3 öğe"); testler de listeyi bu isimle bulur.
- `key={post.id}`: kimlik değişmez, sıra değişse bile React doğru satırı günceller.
- `Reveal index`: satırlar 80 ms arayla belirir (**stagger**).

## Kullanılan kavramlar
- **Semantic list + accessible name**, **React keys**, **Stagger animation**

## Bağlantılı dosyalar
- `PostList.module.css`, `PostRow.tsx`, `LatestPosts.tsx`, `PostIndex.tsx`
