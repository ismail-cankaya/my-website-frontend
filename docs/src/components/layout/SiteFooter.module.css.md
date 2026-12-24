# `src/components/layout/SiteFooter.module.css`

> **Özet:** Footer'ın görünümü: üstte ince ayırıcı çizgi, küçük ve soluk metin, iki ucta hizalanan iki satır.

## Kod üzerinden açıklama
```css
.inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-3); }
```
Geniş ekranda telif solda, konum sağda durur. Dar ekranda `flex-wrap` ile alt alta geçer; `gap` iki satır arasındaki boşluğu korur.

```css
.footer { border-top: 1px solid var(--color-border); color: var(--color-text-muted); }
```
Renkler temadan gelir: lacivert sayfada koyu, kum sayfada açık bir çizgi.

## Phase 7c
`.link`: alt bilgi bağlantısı.

## Phase 7g: arama, etiketler, RSS
Bağlantılar yan yana durur.

## Bağlantılı dosyalar
- `SiteFooter.tsx`
