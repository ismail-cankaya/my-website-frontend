# `src/features/admin/projectForm.test.ts`

> **Özet:** Form fonksiyonlarının testleri: adres önerisi ne zaman izler, ne zaman durur; metrik sınırı ve taşıma; içerik karşılaştırması.

| Test | Beklenen |
|---|---|
| boş adres | başlığı izler |
| eski başlıktan türemiş adres | yeni başlığı izler |
| elle değişmiş adres (`ozel-adres`) | değişmez |
| başlık değişir | aynı dilin adresi önerilir, öteki dil boş kalır |
| başka alan değişir | adres değişmez |
| verilen içerik | değiştirilmez (kopya döner) |
| 8 kez metrik ekle | 6 metrik |
| sınırda taşıma | aynı nesne döner |
| anahtar sırası farklı | yine "aynı" |

## Bağlantılı dosyalar
- `projectForm.ts`
