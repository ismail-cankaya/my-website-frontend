# `src/features/posts/components/PostIndex.module.css`

> **Özet:** Liste gövdesinin alt boşluğu ve öne çıkan yazı ile liste arasındaki boşluk.

## Kod üzerinden açıklama
```css
.section { padding-bottom: var(--space-section); }
.list { margin-top: var(--space-section); }
```
Bölümler arası boşluk tek bir token'dan gelir (`--space-section`, ekran genişliğiyle 64–128px arası); bütün sitede ritim aynı kalır.

## Kullanılan kavramlar
- **Design tokens: spacing scale**

## Bağlantılı dosyalar
- `PostIndex.tsx`
