# `src/lib/content-cache.ts`

> **Özet:** Sitenin içerik önbelleğinin etiketleri: `projects` ve `posts`. Veri fonksiyonları önbelleğe aldıklarını bu etiketlerle işaretler; panelde bir değişiklik olunca ilgili etiket geçersiz kılınır.

## Ne işe yarar?
Etiket adı iki yerde geçer: önbelleğe alan (`features/projects/api.ts`, `features/posts/api.ts` → `cacheTag`) ve tazeleyen (`app/admin/site-content/route.ts` → `revalidateTag`). İkisi aynı sabiti kullanır; yazım hatası etiketi sessizce kopartamaz.

`ContentKind` (`"projects" | "posts"`) panelin tazeleme isteğinde gönderdiği değerdir. `isContentKind` dışarıdan gelen bir değeri (istek gövdesi) önce doğrular (**type guard**).

## Neden `lib/`?
Hem site özellikleri (`features/projects`, `features/posts`) hem panel (`features/admin`) kullanır. Kural: bir özellik başka bir özelliğin iç dosyasını import etmez, ortak olan `lib/`'e konur (`architecture.md`).

## Phase 7d–7e: kişisel site
`profile` etiketi eklendi.

## Bağlantılı dosyalar
- `src/features/projects/api.ts`, `src/features/posts/api.ts`, `src/app/admin/site-content/route.ts`, `src/features/admin/browserApi.ts`
