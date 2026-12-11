# `src/features/admin/draftForm.test.ts`

> **Özet:** Ortak form kurallarının testleri: adres önerisi ne zaman izler, ne zaman durur; içerik karşılaştırması anahtar sırasına bakmaz.

| Test | Beklenen |
|---|---|
| boş adres | başlığı izler |
| eski başlıktan türemiş adres | yeni başlığı izler |
| elle değişmiş adres (`ozel-adres`) | değişmez |
| aynı değerler, farklı nesneler | "aynı" |
| bir alan ya da metrik farklı | "farklı" |
| anahtar sırası farklı | yine "aynı" |

Örnek içerik olarak boş proje kullanılır (`emptyProjectContent`); fonksiyonlar içerik türünden bağımsızdır.

## Bağlantılı dosyalar
- `draftForm.ts`
