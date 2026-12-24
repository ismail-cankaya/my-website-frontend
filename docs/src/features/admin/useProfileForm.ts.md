# `src/features/admin/useProfileForm.ts`

> **Özet:** Profil formunun durumu ve kaydetme işlemi.

## Ne işe yarar?
Projelerin tersine taslak yoktur: kaydedilen hemen yayındadır.

## Nasıl çalışır? (adım adım)
1. Sürüm numarası gönderilir; başkası kaydettiyse çakışma penceresi açılır.
2. Kayıttan sonra sitenin `profile` önbelleği boşaltılır.
3. Hata olursa yazılanlar formda kalır.

## Bağlantılı dosyalar
- `src/features/admin/useDraftActions.ts`: taslaklı içeriklerin karşılığı
