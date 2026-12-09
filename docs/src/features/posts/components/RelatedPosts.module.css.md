# `src/features/posts/components/RelatedPosts.module.css`

> **Özet:** "Diğer yazılar" bölümünün boşlukları ve iki sütunlu kart ızgarası (telefonda tek sütun).

## Kod üzerinden açıklama
```css
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
```
`minmax(0, 1fr)`: uzun bir başlık sütunu genişletemez; iki kart her zaman eşit genişlikte (Phase 3a'da öğrenilen ders).

```css
.item { height: 100%; }
```
`Reveal`'ın oluşturduğu sarmalayıcı da tam yükseklik alır; içindeki kart `height: 100%` ile kendini uzatabilir.

## Kullanılan kavramlar
- **CSS Grid, `minmax()`**, **Responsive breakpoint**

## Bağlantılı dosyalar
- `RelatedPosts.tsx`
