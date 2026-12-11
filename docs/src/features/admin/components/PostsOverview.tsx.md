# `src/features/admin/components/PostsOverview.tsx`

> **Özet:** Yazı listesi sayfası (Phase 6b, Karar 1): başlık ve iki "yeni" butonu, tür filtresi (Tümü · Blog · Haberler), bir sayfa yazı (ya da boş notu) ve sayfa bağlantıları.

## Nasıl çalışır?
- Filtre, adresi değiştiren sade bağlantılardır (`getPostsHref`); seçili olan `aria-current="page"` taşır ve altı çizili görünür. Filtre değişince 1. sayfaya dönülür.
- Sayfa bağlantıları yalnızca birden çok sayfa varsa görünür; filtre korunur ("Önceki sayfa", "Sayfa 2 / 3", "Sonraki sayfa").
- Boş not filtreye göre: "Henüz yazı yok." ya da "Bu türde yazı yok."
- İki ayrı `nav` vardır, adları farklıdır ("Türe göre", "Sayfalar"): ekran okuyucu ikisini ayırt eder.

## Kullanılan kavramlar
- **URL as state** (durum adreste), **landmark** (`nav` + `aria-label`).

## Bağlantılı dosyalar
- `PostsOverview.module.css`, `PostList.tsx`, `NewPostButtons.tsx`, `../postList.ts`, `PostsOverview.test.tsx`
