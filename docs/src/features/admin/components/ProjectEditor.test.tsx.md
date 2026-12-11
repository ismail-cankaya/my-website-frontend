# `src/features/admin/components/ProjectEditor.test.tsx`

> **Özet:** Formun davranış testleri: adres önerisi, dil sekmeleri, kaydet/yayınla/önizle/sil akışları ve hata durumları.

| Test | Beklenen |
|---|---|
| başlık yazılır | adres önerilir |
| sekme değişir | her dilin yazdıkları korunur |
| yeni ziyaret (`bfcacheId` değişir) | form kaydedilmiş taslakla baştan başlar |
| Kaydet | `saveProject({ id, version: 3, content })`; "Kaydedilmemiş değişiklik" kaybolur |
| kirliyken Yayınla | önce `saveProject`, sonra `publishProject({ version: 4 })` |
| `VALIDATION_ERROR` `translations.en.title` | EN sekmesi "eksik alan var", üstte `messages.notReady`, EN başlık alanı "required" açıklamalı |
| `401` | oturum mesajı + yeni sekmede giriş bağlantısı (`next` adresli); yazılan duruyor |
| `EDIT_CONFLICT` | çakışma diyaloğu; "Kapat" → yazılan duruyor, sayfa yenilenmiyor |
| Önizle | `window.open` kayıttan **önce**; sonra sekmenin adresi `/tr/preview/projects/p1` |
| Önizle, kayıt başarısız | sekme kapanır |
| Sil | diyalog; Vazgeç → silinmez; onay → `deleteProject("p1")` ve listeye dönüş |

`browserApi` taklit edilir (gerçek istek yok); `savedAs(4)` API'nin kayda cevabını (yeni sürüm) taklit eder. `invocationCallOrder` iki taklidin hangi sırayla çağrıldığını söyler.

Çeviri taklidi anahtar döndürdüğü için alanlar `fields.title`, sekmeler `tr` / `en` adıyla bulunur.

Yayınladıktan sonra sitenin proje önbelleği tazelenir; tazeleme başarısız olsa da "Yayınlandı." görünür, hata görünmez.

## Bağlantılı dosyalar
- `ProjectEditor.tsx`
