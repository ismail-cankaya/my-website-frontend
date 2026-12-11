# `src/features/admin/components/ConfirmDialog.module.css`

> **Özet:** Ortada en çok 460px'lik kutu, sayfa zemininde, çerçeveli; arkası lacivertin %45'i ile karartılır. Butonlar sağa yaslı; tehlikeli onay kırmızı.

## Kod üzerinden açıklama
```css
.dialog::backdrop {
  background-color: color-mix(in srgb, var(--palette-navy-900) 45%, transparent);
}
```
**`::backdrop`**: modal diyaloğun arkasındaki tam ekran katman. **`color-mix`** paletteki laciverti saydamla karıştırır; renk token'dan gelir, elle renk kodu yazılmaz.

## Bağlantılı dosyalar
- `ConfirmDialog.tsx`
