# `src/features/admin/useFileUpload.ts`

> **Özet:** Panelden dosya yükleme durumu.

## Ne işe yarar?
Tek dosya yükler, yüklenirken ve hata olduğunda ne gösterileceğini söyler.

## Nasıl çalışır? (adım adım)
1. 10 MB üstü dosya gönderilmeden reddedilir.
2. API hatası bir metin anahtarına çevrilir: çok büyük, okunamadı, oturum bitti, genel.

## Kullanılan kavramlar
- **Custom hook:** Durumu ve işlevi bileşenden ayıran fonksiyon.

## Bağlantılı dosyalar
- `src/features/admin/browserApi.ts`: `uploadFile`
- `src/features/admin/components/FilePicker.tsx`: kullanan
