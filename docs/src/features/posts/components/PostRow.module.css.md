# `src/features/posts/components/PostRow.module.css`

> **Özet:** Satırın üç sütunlu düzeni, üzerine gelince sağa kayması ve telefonda alt alta dizilmesi.

## Kod üzerinden açıklama
```css
.row { display: grid; grid-template-columns: 180px minmax(0, 1fr) 120px; align-items: baseline; }
```
Tarih ve tür sabit genişlikte, başlık kalan alanı alır. `align-items: baseline`: üç farklı yazı boyutu aynı **taban çizgisine** oturur; küçük tarih büyük başlıkla aynı hizada okunur.

```css
.row:hover { padding-left: var(--space-3); }
```
Üzerine gelinen satır hafifçe sağa kayar (prototip). Burada `padding` canlandırılır; tek satır ve kısa süre olduğu için maliyet küçüktür.

```css
@media (max-width: 768px) { .row { grid-template-columns: 1fr; gap: 6px; } }
```
Telefonda tarih, başlık ve tür alt alta.

## Kullanılan kavramlar
- **CSS Grid**, **Baseline alignment**, **Media query**

## Bağlantılı dosyalar
- `PostRow.tsx`
