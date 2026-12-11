# `src/features/admin/components/ConfirmDialog.test.tsx`

> **Özet:** Diyalog testleri: `cancel` olayı (Esc'de tarayıcının gönderdiği) `onCancel`'ı çağırır, `onConfirm`'u çağırmaz; açılınca odak Vazgeç'tedir; onay butonu `onConfirm`'u çağırır.

jsdom Esc'ye basınca `cancel` olayı üretmez; test bu olayı doğrudan gönderir, yani tarayıcının yaptığını taklit eder. `showModal`'ın test taklidi `vitest.setup.ts`'tedir.

## Bağlantılı dosyalar
- `ConfirmDialog.tsx`, `vitest.setup.ts`
