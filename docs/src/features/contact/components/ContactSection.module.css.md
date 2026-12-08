# `src/features/contact/components/ContactSection.module.css`

> **Özet:** Form ve bilgiler için iki sütunlu düzen; 1024px altında tek sütun.

## Kod üzerinden açıklama
```css
.grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: clamp(48px, 8vw, 128px); align-items: start; }
```
- Form geniş (7), bilgiler dar (4) sütunda.
- `align-items: start`: kısa bilgi sütunu formun boyuna uzatılmaz, üstte kalır.
- `clamp()`: sütun arası boşluk ekranla büyür ama sınırlar içinde kalır.

## Kullanılan kavramlar
- **CSS Grid `fr` oranları**, **`clamp()`**, **Responsive breakpoint**

## Bağlantılı dosyalar
- `ContactSection.tsx`
