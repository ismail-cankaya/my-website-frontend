# `src/features/admin/components/TagListInput.test.tsx`

> **Özet:** Etiket kutusunun testleri: Enter ile ekler ve kutuyu boşaltır; virgülle ekler ama aynı adı (farklı harf büyüklüğüyle bile) ikinci kez eklemez; "kaldır" yalnızca o etiketi siler; sınıra gelince kutu kapanır ve "dolu" yardım metni görünür.

`Harness`: bileşeni gerçek bir `useState` ile saran küçük test bileşeni; değer gerçekten değişir, test kullanıcının gördüğünü sınar. Metinler prop olarak verildiği için çeviri kütüphanesini taklit etmek (`vi.mock("next-intl")`) gerekmez.

## Bağlantılı dosyalar
- `TagListInput.tsx`
