# `src/features/about/components/Principles.module.css`

> **Özet:** Üç sütunlu ilke ızgarası (telefonda tek sütun) ve her ilkenin üstündeki ince çizgi.

## Kod üzerinden açıklama
```css
.list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-7); }
.item { border-top: 1px solid var(--color-border); padding-top: var(--space-5); }
```
Kart kutusu yerine yalnızca üst çizgi: sade, Apple'ın bilgi sütunlarına benzer bir düzen. `minmax(0, 1fr)` sütunları her zaman eşit tutar.

```css
.number { color: var(--color-accent); }
```
Kobalt yalnızca vurgu metninde (Karar 002): numara küçük bir vurgu olarak kobalttır.

## Kullanılan kavramlar
- **CSS Grid**, **Responsive breakpoint**, **Accent color kuralı**

## Bağlantılı dosyalar
- `Principles.tsx`
