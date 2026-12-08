# `src/components/ui/SectionHeading.module.css`

> **Özet:** Başlık bloğunun yerleşimi: metin solda, bağlantı sağda ve alt hizada; dar ekranda bağlantı alt satıra iner.

## Kod üzerinden açıklama
```css
.heading { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; }
```
**Flexbox:** iki parça iki uca yaslanır. `flex-wrap: wrap` sayesinde yer kalmazsa bağlantı kendiliğinden alta geçer; ayrı bir mobil kuralı gerekmez.

```css
.text > .title:first-child { margin-top: 0; }
```
Üst etiket yoksa başlığın üstünde gereksiz boşluk kalmaz.

## Bağlantılı dosyalar
- `SectionHeading.tsx`
