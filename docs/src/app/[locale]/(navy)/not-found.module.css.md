# `src/app/[locale]/(navy)/not-found.module.css`

> **Özet:** 404 içeriğinin yerleşimi: öğeler alt alta, sola hizalı, eşit aralıklı.

## Kod üzerinden açıklama
```css
.notFound {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  padding-block: var(--space-section);
}
```
- `display: grid` + `gap`: öğeler arasında tek tek `margin` yazmadan eşit boşluk.
- `justify-items: start`: buton tam genişliğe yayılmaz, içeriği kadar yer kaplar.
- `padding-block`: üst ve alt boşluk (mantıksal özellik), bölüm boşluğu token'ından.

## Bağlantılı dosyalar
- `not-found.tsx`
