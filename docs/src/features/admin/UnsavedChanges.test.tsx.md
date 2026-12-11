# `src/features/admin/UnsavedChanges.test.tsx`

> **Özet:** Kirliyken `beforeunload` olayının `preventDefault` edildiğini (tarayıcı uyarır), temizken edilmediğini sınar.

Test, tarayıcının sayfa kapanırken yaptığını taklit eder: `new Event("beforeunload", { cancelable: true })` gönderilir ve `defaultPrevented` okunur.

## Bağlantılı dosyalar
- `UnsavedChanges.tsx`
