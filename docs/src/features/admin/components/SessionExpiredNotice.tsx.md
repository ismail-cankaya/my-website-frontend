# `src/features/admin/components/SessionExpiredNotice.tsx`

> **Özet:** Düzenlerken oturum biterse (`401`) formun üstünde çıkan uyarı: "Oturumunuz sona erdi. Yazdıklarınız bu sayfada duruyor…" ve **yeni sekmede** açılan giriş bağlantısı.

## Neden yeni sekme?
Aynı sekmede giriş sayfasına gitmek formdaki kaydedilmemiş yazıları silerdi. Admin yeni sekmede giriş yapar (çerez bütün sekmelerde geçerli olur), bu sekmeye döner ve butona yeniden basar. Sonraki başarılı işlemde uyarı kaybolur.

`role="alert"`: ekran okuyucu uyarıyı hemen okur.

`returnPath`: formun kendi adresi (`/admin/projects/<id>`, `/admin/posts/<id>`). Giriş sayfası girişten sonra oraya döner (`getLoginPath`).

## Bağlantılı dosyalar
- `SessionExpiredNotice.module.css`, `../adminGate.ts` (`getLoginPath`), `DraftEditorFrame.tsx`
