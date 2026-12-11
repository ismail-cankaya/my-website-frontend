# `src/features/admin/usePostActions.ts`

> **Özet:** Yazı formunun kancası: genel `useDraftActions`'ı yazı istekleriyle (`savePost`, `publishPost`…) ve yazı adresleriyle çağırır. Önizleme adresini (`getPostPreviewPath`) verir.

- Silindikten sonra yazının kaydedilmiş türünün listesi: `/admin/blog` ya da `/admin/news` (`getPostListPath`). Bu yüzden `paths` sabit değil, her yazı için kurulur.
- Önizleme: `/tr/preview/posts/<id>` (Türkçe açılır; sayfadaki dil düğmesiyle İngilizceye geçilir).

Kaydet, yayınla, önizle, çakışma ve oturum kuralları `useDraftActions.ts`'te anlatılır; projelerle birebir aynıdır.

## Bağlantılı dosyalar
- `useDraftActions.ts`, `useProjectActions.ts` (aynı kalıp), `browserApi.ts`, `components/PostEditor.tsx`

`POST_API.refreshSite`: yayınla, yayından kaldır ve silden sonra sitenin yazı önbelleğini boşaltır (`refreshSiteContent("posts")`, Phase 7a).
