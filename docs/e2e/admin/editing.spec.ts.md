# `e2e/admin/editing.spec.ts`

> **Özet:** Düzenlemenin zor durumları: önizleme, giriş yapmamış ziyaretçi, iki kişinin aynı anda kaydetmesi, oturumun düşmesi ve kaydetmeden ayrılma.

| Test | Beklenen |
|---|---|
| kaydedilmemiş başlıkla Önizle | yeni sekme `/tr/preview/projects/<id>`, şerit "Önizleme — yayında değil", yeni başlık; dil düğmesi → `/en/…` ve EN başlık |
| çerezsiz önizleme adresi | giriş sayfası (`?next=`) |
| iki ayrı tarayıcı oturumu (`browser.newContext()`), ikisi de kaydeder | ikincide çakışma diyaloğu; "Güncel hâli yükle" → birincinin kaydettiği değer |
| çerezler silinir, Kaydet | "Oturumunuz sona erdi…", "Yeni sekmede giriş yap", yazılan duruyor |
| kirli formda menüden "Blog ve haberler" (başka bölüme geçiş) | "Kaydetmeden çıkılsın mı?", odak Vazgeç'te; Esc → aynı sayfa, yazılan duruyor |

`context.waitForEvent("page")`: tıklamayla açılan yeni sekmeyi yakalar. `browser.newContext()`: çerezleri ayrı, birbirinden habersiz iki tarayıcı (iki ayrı admin gibi).

## Bağlantılı dosyalar
- `signIn.ts`, `src/features/admin/useProjectActions.ts`, `src/features/admin/UnsavedChanges.tsx`, `src/app/[locale]/(navy)/preview/projects/[id]/page.tsx`
