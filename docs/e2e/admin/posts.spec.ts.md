# `e2e/admin/posts.spec.ts`

> **Özet:** Paneldeki "Blog" ve "Haberler" bölümlerinin uçtan uca testleri, gerçek API ile: boş taslaktan yayına ve silmeye, ayrı listeler ve durum süzgeci, iki dilde önizleme, tehlikeli bağlantının reddi ve adres çakışması.

| Test | Beklenen |
|---|---|
| boş blog yazısında Yayınla | "Yayınlamak için eksikleri tamamlayın.", English sekmesinde eksik işareti, gövde kutusunun açıklaması "Yayınlamak için gerekli." |
| iki dil doldurulur, gövde araç çubuğuyla yazılır, Yayınla | "Yayınlandı."; herkese açık API (`/api/v1/posts/e2e-yazisi?locale=tr`) gövdeyi **birebir** editörün yazdığı gibi döndürür (başlık, kalın kelime, not kutusu) |
| sitede `/tr/blog` ve `/tr/blog/e2e-yazisi` (yeni sekme) | yayınlanan yazı listede ve kendi sayfasında; `/en/blog/e2e-yazisi` → `/en/blog/e2e-post` (Phase 7a: önbellek yayından sonra boşaltıldı) |
| Yayından kaldır, sonra Sil | API 404; sitede yazı sayfası "Aradığınız sayfa bulunamadı.", listede yok; "Yazı silinsin mi?" → `/admin/blog`, yazı yok |
| menüden "Haberler"; yeni boş blog taslağı, menüden "Blog", süzgeç "Taslak" sonra "Yayında" | `/admin/news` başlık "Haberler", örnek haber ve "Yeni haber" butonu; `/admin/blog?status=draft`'ta "Adsız yazı" var, `/admin/blog?status=published`'ta yok |
| yeni haberde Önizle | yeni sekme `/tr/preview/posts/<id>`, şerit, H1, gövdedeki H2 ve not kutusu (`role="note"`); "English" → `/en/…` ve EN başlık |
| `javascript:alert(1)` bağlantısı | "Bu adres kullanılamaz…"; `https://example.com` kabul edilir ve metin bağlantı olur |
| örnek veri haberinin adresi (`saha-ekibi-yeni-surum`) | "Adres başka bir içerikte kullanılıyor." uyarısı ve Türkçe "Adres" alanının açıklamasında hata |

## Yardımcılar
| Ad | Ne yapar |
|---|---|
| `TURKISH` / `ENGLISH` | Bir dilin başlık, özet, yazar ve etiket değerleri. |
| `publicPost(slug, locale)` | Herkese açık yazı ucunun adresi. |
| `bodyEditor(page)` / `toolbar(page)` | Gövde kutusu (`role="textbox"`, "Gövde") ve araç çubuğu ("Gövde araçları"). |
| `fillTexts(page, texts)` | Metin alanlarını doldurur, etiketi Enter'la ekler. |
| `writeBody(page, words)` | Araç çubuğu ve klavyeyle bir H2, kalın kelimeli bir paragraf ve bir not kutusu yazar. |

Gövde **gerçek kullanıcı gibi** yazılır (tıklama + `keyboard.type`), içerik doğrudan editöre konmaz. Böylece araç çubuğu, normalleştirme (`toPostBody`) ve backend sözleşmesi (`richText.schema.ts`) birlikte sınanır (**contract test**). `getByRole("alert").filter(...)`: Next.js'in sayfa duyurucusu da bir `alert` olduğundan doğru uyarı metniyle seçilir. Süzgeç bağlantıları `exact: true` ile seçilir: "Yayında" adı "Yayından kaldırıldı"nın da başıdır.

## Bağlantılı dosyalar
- `signIn.ts`, `src/features/admin/PostEditor.tsx`, `src/features/admin/editor/PostBodyEditor.tsx`, `src/features/admin/postBody.ts`, `src/app/[locale]/(sand)/preview/posts/[id]/page.tsx`
