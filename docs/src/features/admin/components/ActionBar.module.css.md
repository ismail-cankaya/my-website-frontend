# `src/features/admin/components/ActionBar.module.css`

> **Özet:** Çubuk sayfanın zemin renginde, altında ince çizgi; uzun form kayarken üstte kalır (`position: sticky; top: 0`). Dar ekranda bilgi ve butonlar alt alta sarılır (`flex-wrap`).

## Kod üzerinden açıklama
```css
background-color: var(--color-background);
```
Yapışık çubuğun arkası boş olsaydı altından kayan alanlar görünürdü; zemin rengiyle kapatılır.

"Kaydedilmemiş değişiklik" amber (`--color-warning`), "Kaydedildi." yeşil (`--color-success`).

## Bağlantılı dosyalar
- `ActionBar.tsx`

## Kullanılamayan buton
`.textButton[aria-disabled="true"]`: işlem sürerken butonlar soluk görünür (`disabled` değil `aria-disabled`; odak butonda kalsın diye, bkz. `ActionBar.tsx.md`). Üzerine gelince altı çizilmez.

