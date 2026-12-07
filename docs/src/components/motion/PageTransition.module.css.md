# `src/components/motion/PageTransition.module.css`

> **Özet:** Sayfa giriş animasyonu: 12px aşağıdan ve saydamdan, 450ms içinde yerine.

## Kod üzerinden açıklama
```css
.page { animation: page-enter var(--duration-slow) var(--ease-out) both; }
```
`--duration-slow` (450ms), `tokens.md`'de "sayfa geçişi" için ayrılmış süredir. Mesafe (12px) bilinçli olarak küçüktür: sayfa her açıldığında oynayan bir hareket, büyük olursa kısa sürede yorucu olur.

## Bağlantılı dosyalar
- `PageTransition.tsx`, `src/styles/tokens.css`
