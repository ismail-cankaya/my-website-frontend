# `src/app/admin/(panel)/projects/page.tsx`

> **Özet:** `/admin/projects` sayfası: bütün projeleri (taslaklar dahil) sitedeki sırayla API'den çeker ve `ProjectsOverview`'a verir.

## Nasıl çalışır?
1. `getAdminProjects()` sunucuda, admin'in çereziyle `GET /api/v1/admin/projects` çağırır.
2. Sunucunun o anki saati (`new Date().toISOString()`) de verilir: "2 saat önce" metni sunucu ve tarayıcıda aynı çıksın.
3. Veri her istekte taze okunur; dinamik parça `<Suspense>` içinde (`cacheComponents`).

Menü ve oturum kontrolü üstteki `(panel)/layout.tsx`'ten gelir.

## Bağlantılı dosyalar
- `features/admin/serverApi.ts`, `features/admin/components/ProjectsOverview.tsx`
