# `src/features/admin/serverApi.ts`

> **Özet:** Panelin **sunucuda** yaptığı okumalar: giriş yapan admin (`getCurrentAdmin`), proje listesi (`getAdminProjects`) ve tek bir projenin taslağı (`getAdminProject`). Tarayıcıdan gelen oturum çerezini API'ye iletir.

## Ne işe yarar?
Admin sayfaları **Server Component**'tir: liste ve formun ilk hâli sunucuda, sayfa çizilirken çekilir; tarayıcı hazır sayfayı alır. Sunucu API'ye kendi adına değil, sayfayı isteyen admin adına gider: gelen istekteki `session` çerezini okuyup aynen `Cookie` başlığına koyar.

## Nasıl çalışır? (adım adım)
1. `cookies()` (Next.js) gelen isteğin çerezlerini verir; `session` çerezi okunur.
2. İstek `getApiUrl()` + `/api/v1/...` adresine, `Cookie: session=…` başlığıyla gider. (Okuma isteği olduğu için `Origin` gerekmez.)
3. Bilinen "yok" durumları `null`'a çevrilir: oturum yok → `getCurrentAdmin()` `null`; proje yok (`404`) ya da bozuk id (`400`) → `getAdminProject()` `null`. Sayfa buna göre giriş sayfasına yönlendirir ya da 404 gösterir.
4. Diğer hatalar `ApiError` olarak atılır (ör. API kapalı).

## Yazılar (Phase 6b)
- `getAdminPosts({ type, status, page })`: bir türün (blog ya da haberler) bir sayfa yazısı (`POSTS_PAGE_SIZE` = 20), son değişen en üstte. `status` verilirse yalnızca o durumdakiler (taslak, yayında, yayından kaldırılmış). Sayfa bilgisi (`meta`: toplam) de döner: liste sayfalamayı buradan çizer. Bunun için `requestJson` yerine `requestPage` kullanılır (`src/lib/api-client.ts`).
- `getAdminPost(id)`: bir yazının taslağı; yoksa (`404`) ya da id bozuksa (`400`) `null`.
- `sessionHeaders()`: çerez başlığını kuran ortak yardımcı; iki istek türü de kullanır.

## Kod üzerinden açıklama
```ts
return session ? { Cookie: `${SESSION_COOKIE}=${session}` } : undefined;
```
Çerez yoksa başlık hiç gönderilmez; API `401` döner ve `getCurrentAdmin` `null` olur.

## Phase 7c
`getAdminMessages` ve menü için `getUnreadMessageCount` eklendi.

## Phase 7d–7e: kişisel site
`getAdminProfile` eklendi.

## Kullanılan kavramlar
- **Server Component:** sunucuda çalışan React bileşeni; veri çekebilir, çerez okuyabilir, tarayıcıya JavaScript göndermez.
- **Dinamik render:** `cookies()` okuyan sayfa her istekte yeniden çizilir, önbelleğe alınmaz (her admin güncel taslağı görmeli).

## Bağlantılı dosyalar
- `src/lib/api-client.ts`, `session.ts`, `types.ts`; tarayıcı tarafı: `browserApi.ts`

## Dikkat / sık yapılan hatalar
- Bu dosya yalnızca sunucu bileşenlerinden import edilmeli: `cookies()` tarayıcıda yoktur.
