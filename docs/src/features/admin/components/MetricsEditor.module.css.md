# `src/features/admin/components/MetricsEditor.module.css`

> **Özet:** Her metrik çerçeveli bir kutu; üst satırda üç eşit sütun (değer, biçim, ondalık), altta iki sütun (TR ve EN etiket), en altta metin görünümlü küçük işlem butonları. "Metrik ekle" kobalt (bağlantı rengi).

## Kod üzerinden açıklama
```css
grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
```
Üç eşit sütun; `minmax(0, …)` uzun bir değerin sütunu taşırmasını önler.

## Bağlantılı dosyalar
- `MetricsEditor.tsx`
