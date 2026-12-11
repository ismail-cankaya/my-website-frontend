# `src/app/admin/(panel)/posts/page.tsx`

> **Özet:** `/admin/posts` sayfası: blog yazılarını ve haberleri (taslaklar dahil), son değişen en üstte, sayfa sayfa API'den çeker ve `PostsOverview`'a verir.

## Nasıl çalışır?
1. Adresin sorgusu okunur (`parsePostsQuery`): `?type=blog|news` (yoksa ya da tanınmıyorsa "Tümü"), `?page=2` (yoksa ya da bozuksa 1).
2. `getAdminPosts(query)` sunucuda, admin'in çereziyle `GET /api/v1/admin/posts?…` çağırır; yazılar ve sayfa bilgisi (`meta`) döner.
3. Sunucunun o anki saati de verilir: "2 saat önce" sunucu ve tarayıcıda aynı çıksın.
4. Veri her istekte taze okunur; dinamik parça `<Suspense>` içinde (`cacheComponents`). `searchParams` bir **Promise**'tir (Next.js 15+), `await` ile okunur.

Filtre ve sayfa adreste durduğu için bağlantı paylaşılabilir, sayfa yenilenince aynı görünüm gelir, geri tuşu önceki filtreye döner.

## Bağlantılı dosyalar
- `features/admin/postList.ts`, `features/admin/serverApi.ts`, `features/admin/components/PostsOverview.tsx`
