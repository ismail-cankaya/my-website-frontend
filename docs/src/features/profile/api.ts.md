# `src/features/profile/api.ts`

> **Özet:** Profil verisinin tek kapısı.

## Ne işe yarar?
`GET /api/v1/profile` yanıtını en çok bir saat saklar. Panelde kaydedince `profile` etiketi boşaltılır, değişiklik hemen görünür.

## Kullanılan kavramlar
- **Facade:** Verinin nereden geldiğini saklayan basit arayüz.

## Bağlantılı dosyalar
- `src/lib/content-cache.ts`: önbellek etiketleri
