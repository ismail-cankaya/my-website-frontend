# `src/features/admin/editor/PostBodyEditor.test.tsx`

> **Özet:** Editör bileşeninin testleri (jsdom, gerçek Tiptap): etiketli yazma alanı ve araç çubuğu; hata alana bağlı; form gövdeyi değiştirince editör izler ve bunu geri bildirmez; izin verilmeyen bağlantı adresi uyarı verir, Escape formu kapatır; ok tuşları araç çubuğunda gezdirir (sağ: sonraki, sol: önceki, başa dönünce sondaki).

Çeviri kütüphanesi taklit edilir (`vi.mock("next-intl")`): metin yerine anahtar görünür ("bold", "invalid").

## Bağlantılı dosyalar
- `PostBodyEditor.tsx`
