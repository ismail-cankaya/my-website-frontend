# `src/features/home/components/Statement.module.css`

> **Özet:** İfade bölümündeki büyük paragrafın yazı stili. Bölümün yüksekliği ve sabitleme `FilmStrip.module.css`'tedir.

## Kod üzerinden açıklama
```css
.text { max-width: 18em; font-size: var(--text-h2); line-height: 1.22; }
```
Satır uzunluğu `em` ile sınırlanır: yazı büyüdükçe sınır da büyür, satır başına kelime sayısı aynı kalır. Metin artık sayfanın tamamında değil orta sütunda durduğu için sınır 22em'den 18em'e indi.

Önceki `min-height: 120vh` kuralı kaldırıldı. Kelimelerin aydınlanması için gereken kaydırma mesafesini artık `FilmStrip`'in 380vh'lik bölümü sağlıyor.

## Bağlantılı dosyalar
- `Statement.tsx`, `src/components/motion/FilmStrip.module.css`
