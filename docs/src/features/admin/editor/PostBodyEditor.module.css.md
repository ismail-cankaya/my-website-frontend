# `src/features/admin/editor/PostBodyEditor.module.css`

> **Özet:** Editörün çerçevesi (kart zemini, yuvarlak köşe; hata varken kırmızı) ve yazma alanının içindeki blokların görünümü.

## Neden bloklar ayrıca biçimleniyor?
Yazma alanı makale sayfasına (`ArticleBody.module.css`) yakın görünür ama biraz küçük: admin başlık, alıntı, liste, not kutusu ve kod bloğunu formdan ayrılmadan ayırt eder. Ayrıntılı görünüm için Önizle vardır.

- Alanın en az yüksekliği 320px: boş bir yazı da yazmaya davet eder.
- Yazma alanının kendi odak çizgisi yok; odağı çerçeve gösterir (`.frame:focus-within`).
- Bağlantılar Kobalt (vurgu metni), altı çizili.

## Bağlantılı dosyalar
- `PostBodyEditor.tsx`, `src/features/posts/components/ArticleBody.module.css`
