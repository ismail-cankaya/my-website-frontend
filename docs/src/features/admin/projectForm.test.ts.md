# `src/features/admin/projectForm.test.ts`

> **Özet:** Proje formu fonksiyonlarının testleri: başlık değişince adres önerisi, metrik sınırı ve taşıma. (Adres önerisinin kendisi ve içerik karşılaştırması: `draftForm.test.ts`.)

| Test | Beklenen |
|---|---|
| başlık değişir | aynı dilin adresi önerilir, öteki dil boş kalır |
| başka alan değişir | adres değişmez |
| verilen içerik | değiştirilmez (kopya döner) |
| 8 kez metrik ekle | 6 metrik |
| sınırda taşıma | aynı nesne döner |

## Bağlantılı dosyalar
- `projectForm.ts`
