# `src/features/admin/components/NewPostButtons.tsx`

> **Özet:** "Yeni haber" ve "Yeni blog yazısı" butonları: her biri o türde boş bir taslak oluşturur (`POST /admin/posts`) ve formunu açar.

## Nasıl çalışır?
- Tür, taslağın içine yazılır (`emptyPostContent(type)`); formdan sonra değiştirilebilir.
- İstek sürerken iki buton da devre dışı; basılan buton "Oluşturuluyor…" der.
- Hata olursa butonların yanında "Yazı oluşturulamadı." (`role="alert"`).
- `finally` içinde butonlar hazır hâle döner: Next.js liste sayfasını saklar (React Activity), geri dönülünce butonlar kilitli kalmamalı.
- Görsel ağırlık: blog yazısı daha sık yazılır, dolu (birincil) buton; haber çerçeveli (ikincil).

## Bağlantılı dosyalar
- `NewPostButtons.module.css`, `../postDraft.ts`, `../browserApi.ts`, `NewProjectButton.tsx` (aynı kalıp), `NewPostButtons.test.tsx`
