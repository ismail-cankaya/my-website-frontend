# `src/features/admin/components/PostEditor.test.tsx`

> **Özet:** Yazı formunun testleri (gerçek Tiptap editörüyle, API taklit edilerek).

| Test | Beklenen |
|---|---|
| ilk açılış | tür, kapak, özet, etiketler ve etiketli gövde alanı görünür |
| başlık, etiket, tür değişir, Kaydet | adres önerilir; istek sürüm 2 ve bütün içerikle gider; kayıttan sonra "kaydedilmemiş" yok |
| başlık + liste içeren gövde yüklenir, editöre tıklanır | "kaydedilmemiş değişiklik" görünmez (normalleştirme) |
| yayında `translations.en.body` eksik | English sekmesi işaretli; gövdenin altında "gerekli" |
| Sil → onay | "Yazı silinsin mi?" diyaloğu; silinir, listeye gidilir |
| Önizle (değişiklik yok) | kaydetmeden sekme `/tr/preview/posts/b1` olur |

Silindikten sonra sitenin yazı önbelleği tazelenir ve yazının türünün listesine (`/admin/blog`) dönülür. Genel panelde salt okunur yayın tarihi ("4 Aralık 2026" ya da "Henüz yayınlanmadı") ve konum izinde türün listesi.

## Bağlantılı dosyalar
- `PostEditor.tsx`
