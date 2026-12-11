# `src/features/admin/components/ConfirmDialog.tsx`

> **Özet:** "Emin misiniz?" diyaloğu: başlık, açıklama, Vazgeç ve onay butonu. Silme, yayından kaldırma, değişiklikleri atma, kaydetmeden çıkma ve çakışmada kullanılır.

## Nasıl çalışır?
Tarayıcının yerleşik **`<dialog>`** öğesi ve `showModal()`:
- arkadaki sayfa karartılır (`::backdrop`) ve tıklanamaz,
- klavye odağı diyaloğun içinde kalır (**focus trap**),
- Esc tuşu `cancel` olayını tetikler.

Açılınca odak **Vazgeç**'e gelir: Enter'a yanlışlıkla basmak hiçbir şeyi silmez. `tone="danger"` onay butonunu kırmızı yapar.

## Kod üzerinden açıklama
```tsx
function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
  event.preventDefault();
  onCancel();
}
```
Esc'de tarayıcı diyaloğu kendisi kapatmak ister; `preventDefault` ile durdurulur ve karar üst bileşene bırakılır (`open` prop'u). Böylece diyaloğun açık/kapalı durumu tek yerde (React durumunda) kalır.

`aria-labelledby` / `aria-describedby`: ekran okuyucu diyaloğu başlığı ve açıklamasıyla okur.

## Kullanılan kavramlar
- **Native dialog**, **modal**, **focus trap**, **controlled component**.

## Bağlantılı dosyalar
- `ConfirmDialog.module.css`, `ConflictDialog.tsx`, `ProjectEditor.tsx`, `../UnsavedChanges.tsx`, `ConfirmDialog.test.tsx`
