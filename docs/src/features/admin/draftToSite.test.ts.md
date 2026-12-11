# `src/features/admin/draftToSite.test.ts`

> **Özet:** Dönüşümün testleri: boş taslak kırılmaz (bu yıl, `dashboard`, metrik yok); seçilen dilin başlığı ve etiketleri, iki dilin adresleri; değersiz metrik atılır, `decimals: null` alanı hiç eklenmez.

## Bağlantılı dosyalar
- `draftToSite.ts`

## Yazılar
- Boş yazı taslağı: başlık boş, kapak `dashboard`, tarih `today`, okuma süresi 1 dakika.
- Dolu taslak: seçilen dilin başlığı, seçili kapak, ilk yayın tarihi, iki dilin adresi.
