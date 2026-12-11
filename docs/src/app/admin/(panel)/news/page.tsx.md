# `src/app/admin/(panel)/news/page.tsx`

> **Özet:** `/admin/news` sayfası: menüdeki **Haberler** bölümü. Haberleri (taslaklar dahil), son değişen en üstte, durum süzgeci ve sayfalarla listeler.

## Nasıl çalışır?
- Sekme başlığı "Haberler" (`generateMetadata`).
- İçerik `PostsListPage`'tir, türü `"news"`; sorgu (`?status=draft&page=2`) orada okunur. Veri her istekte taze okunur; dinamik parça `<Suspense>` içinde (`cacheComponents`).
- Süzgeç ve sayfa adreste durduğu için bağlantı paylaşılabilir, sayfa yenilenince aynı görünüm gelir, geri tuşu önceki süzgece döner.

Blog ve haberler ayrı bölümler (Phase 6 tasarımı, Karar 3: "Menü: Projeler, Blog, Haberler"); yazının formu ikisi için de `/admin/posts/<id>`.

## Bağlantılı dosyalar
- `features/admin/components/PostsListPage.tsx`, `blog/page.tsx` (aynı kalıp)
