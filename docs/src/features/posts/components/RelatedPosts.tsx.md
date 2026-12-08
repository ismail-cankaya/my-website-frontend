# `src/features/posts/components/RelatedPosts.tsx`

> **Özet:** Makalenin sonundaki "Diğer yazılar": iki kart ve tüm yazılara bağlantı.

## Ne işe yarar?
Okuyucu yazıyı bitirince sayfadan çıkmak yerine bir sonraki yazıya geçebilsin. Hangi yazıların gösterileceğine `getRelatedPosts` karar verir (şimdilik en yeni iki yazı, mevcut yazı hariç); ileride etiket benzerliğine göre seçilebilir, bu bileşen değişmez.

## Kod üzerinden açıklama
```tsx
if (posts.length === 0) return null;
```
Başka yazı yoksa boş bir başlık gösterilmez.

```tsx
<Reveal index={index} className={styles.item}>
  <PostCard post={post} />
</Reveal>
```
Kartlar ekrana girince art arda (80 ms arayla) belirir. `className={styles.item}` ile `height: 100%`: iki kart aynı yükseklikte kalır.

## Kullanılan kavramlar
- **Composition**, **Stagger animation**, **Early return**

## Bağlantılı dosyalar
- `RelatedPosts.module.css`, `PostCard.tsx`, `../api.ts` (`getRelatedPosts`)
