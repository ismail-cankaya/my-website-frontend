# `src/app/admin/(panel)/blog/page.tsx`

> **Özet:** `/admin/blog` sayfası: menüdeki **Blog** bölümü. Blog yazılarını (taslaklar dahil), son değişen en üstte, durum süzgeci ve sayfalarla listeler.

## Nasıl çalışır?
- Sekme başlığı "Blog" (`generateMetadata`).
- İçerik `PostsListPage`'tir, türü `"blog"`; sorgu (`?status=draft&page=2`) orada okunur. Veri her istekte taze okunur; dinamik parça `<Suspense>` içinde (`cacheComponents`).
- Süzgeç ve sayfa adreste durduğu için bağlantı paylaşılabilir, sayfa yenilenince aynı görünüm gelir, geri tuşu önceki süzgece döner.

Blog ve haberler ayrı bölümler (Phase 6 tasarımı, Karar 3: "Menü: Projeler, Blog, Haberler"); yazının formu ikisi için de `/admin/posts/<id>`.

## Bağlantılı dosyalar
- `features/admin/components/PostsListPage.tsx`, `news/page.tsx` (aynı kalıp)
