# `src/app/admin/site-content/route.ts`

> **Özet:** `POST /admin/site-content` (`{ "kind": "projects" | "posts" }`): paneldeki bir değişiklikten sonra sitenin o türdeki önbelleğini boşaltır; bir sonraki ziyaretçi içeriği API'den taze alır. Yalnızca giriş yapmış admin çağırabilir.

## Nasıl çalışır?
1. `getCurrentAdmin()` isteğin oturum çerezini API'ye sorar (`/auth/me`); oturum yoksa `401`.
2. Gövdedeki `kind` doğrulanır (`isContentKind`); değilse `400`.
3. `revalidateTag(CONTENT_TAGS[kind], { expire: 0 })`: o etiketli bütün önbellek kayıtları geçersiz. `expire: 0`: hiçbir ziyaretçiye eski içerik bir kez daha gösterilmez, bir sonraki istek taze veriyi bekler.
4. `204`.

Panel bunu yayınla, yayından kaldır, sil ve sıralama başarılı olunca çağırır (`useDraftActions`, `ProjectList`). İstek başarısız olsa da işlem kaydedilmiştir: site en geç bir saatte kendini tazeler (`cacheLife("hours")`).

## Neden Route Handler, Server Action değil?
Server Action'da tazeleme, açık sayfayı (panelin formunu) da yeniden çizer. Form `key={version}` ile kurulduğu için baştan başlar ve "Yayınlandı." mesajı kaybolur. Route Handler'daki tazeleme yalnızca sunucu önbelleğini boşaltır, açık sayfaya dokunmaz (Next.js belgesi: `revalidateTag` → "Client cache behavior").

## Güvenlik
- Oturum çerezi `SameSite=Strict`: başka bir site bu isteği admin adına gönderemez (CSRF).
- `/admin` altında olduğu için çerezsiz istek `proxy.ts`'te giriş sayfasına yönlenir; asıl kontrol yine API'dedir.
- Yalnızca iki sabit etiketten biri boşaltılabilir.

## Phase 7d–7e: kişisel site
Profil kaydedilince de çağrılır.

## Phase 9
Sitenin açılışında bütün önbelleği boşaltan ayrı bir uç vardır: `src/app/api/refresh/route.ts`.

## Kullanılan kavramlar
- **Route Handler**, **on-demand revalidation**, **cache tag**.

## Bağlantılı dosyalar
- `src/lib/content-cache.ts`, `src/features/admin/serverApi.ts`, `src/features/admin/browserApi.ts` (`refreshSiteContent`), `src/features/projects/api.ts`, `src/features/posts/api.ts`
