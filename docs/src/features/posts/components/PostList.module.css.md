# `src/features/posts/components/PostList.module.css`

> **Özet:** Listenin en üstüne ince bir çizgi koyar.

## Kod üzerinden açıklama
```css
.list { border-top: 1px solid var(--color-border); }
```
Her satırın altında çizgi vardır (`PostRow`); listenin üstündeki çizgi buradan gelir. Böylece ilk satır da iki çizgi arasında kalır.

## Kullanılan kavramlar
- **Theme tokens**

## Bağlantılı dosyalar
- `PostList.tsx`, `PostRow.module.css`
