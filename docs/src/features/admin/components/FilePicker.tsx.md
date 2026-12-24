# `src/features/admin/components/FilePicker.tsx`

> **Özet:** Dosya penceresini açan ve seçileni yükleyen düğme.

## Ne işe yarar?
Gerçek `<input type="file">` yalnızca gözden gizlidir; klavye ve ekran okuyucu ona ulaşır. Görünen düğme onun etiketidir.

## Nasıl çalışır? (adım adım)
1. Seçimden sonra alan boşaltılır; aynı dosya yeniden seçilebilir.
2. Hata `role="alert"` ile okunur.

## Bağlantılı dosyalar
- `src/features/admin/useFileUpload.ts`: yükleme
