# `src/features/projects/components/ProjectGrid.module.css`

> **Özet:** Kart ızgarası: üç eşit sütun; 1024px altında iki, 640px altında tek sütun.

## Kod üzerinden açıklama
```css
grid-template-columns: repeat(3, minmax(0, 1fr));
```
`1fr` tek başına "en az içeriğin genişliği kadar" demektir; geniş bir içerik (ör. tek satıra sığmak isteyen terminal yazısı) sütunu genişletir ve sütunlar eşit olmaz. `minmax(0, 1fr)` en küçük genişliği 0 yapar, sütunlar her zaman eşit kalır. Phase 3a'da bu yüzden kartlar eşit değildi; düzeltildi.

```css
list-style: none; padding: 0;
```
Liste işaretleri ve girintisi kaldırılır; anlam (liste) kalır, görünüm ızgara olur.

## Kullanılan kavramlar
- **CSS Grid, `fr` birimi, `minmax()`**, **Responsive breakpoints**

## Bağlantılı dosyalar
- `ProjectGrid.tsx`
