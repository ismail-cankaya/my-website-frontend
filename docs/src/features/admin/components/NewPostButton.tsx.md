# `src/features/admin/components/NewPostButton.tsx`

> **Özet:** Blog listesinde "Yeni blog yazısı", haber listesinde "Yeni haber" butonu: listenin türünde boş bir taslak oluşturur (`POST /admin/posts`) ve formunu (`/admin/posts/<id>`) açar.

## Nasıl çalışır?
- Tür (`type` prop'u) taslağın içine yazılır (`emptyPostContent(type)`); formdan sonra değiştirilebilir.
- İstek sürerken buton devre dışı ve "Oluşturuluyor…" der.
- Hata olursa butonun yanında "Yazı oluşturulamadı." (`role="alert"`).
- `finally` içinde buton hazır hâle döner: Next.js liste sayfasını saklar (React Activity), geri dönülünce buton kilitli kalmamalı.

## Bağlantılı dosyalar
- `NewPostButton.module.css`, `../postDraft.ts`, `../browserApi.ts`, `../postList.ts`, `NewProjectButton.tsx` (aynı kalıp), `NewPostButton.test.tsx`
