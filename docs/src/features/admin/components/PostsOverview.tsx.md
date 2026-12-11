# `src/features/admin/components/PostsOverview.tsx`

> **Özet:** Blog listesi ya da haber listesi (Phase 6 tasarımı, "Yazı listesi"): türün başlığı ve "yeni" butonu, durum süzgeci (Hepsi · Taslak · Yayında · Yayından kaldırıldı), bir sayfa yazı (ya da boş notu) ve sayfa bağlantıları.

## Nasıl çalışır?
- `type` hangi listenin çizildiğini söyler: başlık ("Blog" / "Haberler"), buton ("Yeni blog yazısı" / "Yeni haber") ve bütün bağlantılar ona göre.
- Süzgeç, adresi değiştiren sade bağlantılardır (`getPostsHref`); seçili olan `aria-current="page"` taşır ve altı çizili görünür. Süzgeç değişince 1. sayfaya dönülür.
- Sayfa bağlantıları yalnızca birden çok sayfa varsa görünür; süzgeç korunur ("Önceki sayfa", "Sayfa 2 / 3", "Sonraki sayfa").
- Boş not: süzgeç yoksa türe göre ("Henüz blog yazısı yok.", "Henüz haber yok."), varsa "Bu durumda yazı yok."
- İki ayrı `nav` vardır, adları farklıdır ("Duruma göre", "Sayfalar"): ekran okuyucu ikisini ayırt eder.

## Kullanılan kavramlar
- **URL as state** (durum adreste), **landmark** (`nav` + `aria-label`).

## Bağlantılı dosyalar
- `PostsOverview.module.css`, `PostList.tsx`, `NewPostButton.tsx`, `PostsListPage.tsx`, `../postList.ts`, `PostsOverview.test.tsx`
