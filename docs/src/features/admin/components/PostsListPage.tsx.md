# `src/features/admin/components/PostsListPage.tsx`

> **Özet:** `/admin/blog` ve `/admin/news` sayfalarının ortak içi: adresin sorgusunu okur, o türün bir sayfa yazısını sunucuda API'den çeker ve `PostsOverview`'a verir.

## Nasıl çalışır?
1. `searchParams` (bir **Promise**) beklenir ve `parsePostsQuery` ile okunur: `?status=` (yoksa ya da tanınmıyorsa "Hepsi"), `?page=` (yoksa ya da bozuksa 1).
2. `getAdminPosts({ type, status, page })` sunucuda, admin'in çereziyle `GET /api/v1/admin/posts?type=…&status=…` çağırır; yazılar ve sayfa bilgisi (`meta`) döner.
3. Sunucunun o anki saati de verilir: "2 saat önce" sunucu ve tarayıcıda aynı çıksın.

İki sayfa dosyası yalnızca türü verir; iki liste birbirinden ayrışamaz. Bu bir **Server Component**'tir; sayfalar onu `<Suspense>` içinde çizer (`cacheComponents`: istek anı verisi kabuğun dışında).

## Bağlantılı dosyalar
- `src/app/admin/(panel)/blog/page.tsx`, `src/app/admin/(panel)/news/page.tsx`, `PostsOverview.tsx`, `../postList.ts`, `../serverApi.ts`
