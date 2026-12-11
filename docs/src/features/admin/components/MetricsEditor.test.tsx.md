# `src/features/admin/components/MetricsEditor.test.tsx`

> **Özet:** Metrik düzenleyicinin testleri: 6 metrikten sonra "Metrik ekle" devre dışı; "42,5" yazılınca kutu "42,5" gösterir, içerikte 42.5 sayısı durur; kutu temizlenince değer `null` olur.

`latest`: `Harness`'in son bildirdiği metrik listesi; değişiklik işleyicisinde (çizim sırasında değil) yazılır, React'in "çizim saf olmalı" kuralına uyar.

## Bağlantılı dosyalar
- `MetricsEditor.tsx`
