# `src/features/admin/usePostActions.ts`

> **Özet:** Yazı formunun kancası: genel `useDraftActions`'ı yazı istekleriyle (`savePost`, `publishPost`…) ve yazı adresleriyle çağırır. Önizleme adresini (`getPostPreviewPath`) verir.

- Silindikten sonra liste: `/admin/posts`.
- Önizleme: `/tr/preview/posts/<id>` (Türkçe açılır; sayfadaki dil düğmesiyle İngilizceye geçilir).

Kaydet, yayınla, önizle, çakışma ve oturum kuralları `useDraftActions.ts`'te anlatılır; projelerle birebir aynıdır.

## Bağlantılı dosyalar
- `useDraftActions.ts`, `useProjectActions.ts` (aynı kalıp), `browserApi.ts`, `components/PostEditor.tsx`
