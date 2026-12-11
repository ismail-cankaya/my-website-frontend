# `src/features/admin/useProjectActions.ts`

> **Özet:** Proje formunun kancası: genel `useDraftActions`'ı proje istekleriyle (`saveProject`, `publishProject`…) ve proje adresleriyle çağırır. Ayrıca proje listesinin adresini (`PROJECTS_PATH`) ve önizleme adresini (`getPreviewPath`) verir.

## Nasıl çalışır?
```ts
const PROJECT_API: DraftApi<ProjectDraftContent, AdminProject> = {
  save: saveProject,
  publish: publishProject,
  …
  refreshSite: () => refreshSiteContent("projects"),
};
```
`refreshSite`: yayınla, yayından kaldır ve silden sonra sitenin proje önbelleğini boşaltır (Phase 7a).
`DraftApi` tipi, verilen fonksiyonların doğru imzada olduğunu derleyicide denetler. Kuralların kendisi (sürüm, hata, önizleme sekmesi) `useDraftActions.ts`'te anlatılır.

- `PROJECTS_PATH` = `/admin/projects`
- `getPreviewPath(id)` = `/tr/preview/projects/<id>` (önizleme Türkçe açılır; sayfadaki dil seçiciyle İngilizceye geçilir).

## Kullanılan kavramlar
- **Custom hook**, **dependency injection** (istekler parametre olarak verilir).

## Bağlantılı dosyalar
- `useDraftActions.ts`, `browserApi.ts`, `components/ProjectEditor.tsx`
