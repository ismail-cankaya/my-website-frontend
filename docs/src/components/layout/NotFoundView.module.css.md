# `src/components/layout/NotFoundView.module.css`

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
- `NotFoundView.tsx` (Phase 3b'de `(navy)/not-found.module.css` dosyasından buraya taşındı)
