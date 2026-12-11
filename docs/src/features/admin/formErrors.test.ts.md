# `src/features/admin/formErrors.test.ts`

> **Özet:** Hata eşlemenin testleri: eksik alan ve dili, yanlış biçimli adres, metrik etiketinin dili, ortak alan (dil yok), boş yıl (`null` → gerekli), kullanılan adres, çakışma ve oturum (boş sonuç), ağ hatası ve bilinmeyen hata (genel mesaj).

| gövdenin derininde ya da tek bir etikette hata | alanın bütünü işaretlenir (`translations.tr.body`, `translations.en.tags`); iki dil de işaretli |

## Bağlantılı dosyalar
- `formErrors.ts`

## Taslağa bakan kurallar
- Seçilmemiş çizim (`visual: null`, API: "Invalid option …") ve boşluklardan ibaret metrik etiketi → `required`.
- Değer var ama yanlışsa (`visual: "photo"`) → `invalid` kalır.
