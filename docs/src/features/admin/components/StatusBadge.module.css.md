# `src/features/admin/components/StatusBadge.module.css`

> **Özet:** Rozet renkleri temanın durum renklerinden gelir: taslak gri (`--color-text-muted`), yayında yeşil (`--color-success`), değişiklik var amber (`--color-warning`), kaldırıldı kırmızı (`--color-error`).

## Kod üzerinden açıklama
```css
.dot { background-color: currentcolor; }
```
Nokta, metnin rengini (`currentcolor`) alır; her durum için yalnızca metin rengi yazılır.

## Bağlantılı dosyalar
- `StatusBadge.tsx`, `src/styles/themes.css`
