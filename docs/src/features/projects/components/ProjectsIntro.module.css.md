# `src/features/projects/components/ProjectsIntro.module.css`

> **Özet:** Liste başlığının boşlukları: sabit üst menünün yüksekliği + 96px üstten, 64px alttan.

## Kod üzerinden açıklama
```css
padding-top: calc(var(--header-height) + var(--space-9));
```
Üst menü `position: fixed` olduğu için içeriğin üstüne biner; menünün yüksekliği kadar ek boşluk bırakılır.

## Bağlantılı dosyalar
- `ProjectsIntro.tsx`
