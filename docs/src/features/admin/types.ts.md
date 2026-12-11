# `src/features/admin/types.ts`

> **Özet:** Admin API'sinin TypeScript sözleşmesi: bir taslağın durumu (`DraftState`), proje taslağının içeriği (`ProjectDraftContent`), listedeki özet (`AdminProjectSummary`), giriş yapan admin (`AdminUser`) ve formun uzunluk sınırları.

## Ne işe yarar?
Panelin her parçası (API fonksiyonları, form, liste, önizleme) aynı şekilleri kullanır. Tipler backend'deki karşılıklarını **birebir** yansıtır: `projects.admin.types.ts`, `projects.draft.schema.ts`, `shared/drafts.ts`. Backend bir alanı değiştirirse bu dosya da değişmelidir.

## Kod üzerinden açıklama
```ts
export type ProjectDraftContent = {
  year: number | null;
  visual: MockVisual | null;
  translations: Record<AppLocale, ProjectDraftTranslation>;
  metrics: ProjectDraftMetric[];
  …
};
```
Taslak **yarım** olabilir: yıl ve çizim `null`, metinler boş. Yayınlarken backend hepsinin dolu olmasını ister (Phase 5b: gevşek/sıkı kontrol). `Record<AppLocale, …>` iki dilin de her zaman bulunduğunu söyler (`tr`, `en`).

```ts
export type MockVisual = ProductMockVariant;
```
Gerçek görsel yerine kullanılan hazır çizimler (`dashboard`, `list`, `grid`, `code`, `chart`). Sitenin `ProductMock` bileşeniyle aynı tip; görsel yükleme Phase 7b'de.

```ts
export const PROJECT_TEXT_LIMITS: Record<ProjectTextField, number> = { slug: 200, title: 200, … };
```
Backend'in en uzun uzunlukları; formdaki `maxLength` için. Sınır aşılırsa backend zaten `400` verir; buradaki amaç admin'in yazarken sınırı görmesi. `Record<ProjectTextField, number>` her metin alanı için bir sayı yazılmasını zorunlu kılar; alan eklenirse burada unutulamaz.

## Kullanılan kavramlar
- **Contract types** (sözleşme tipleri): iki uygulamanın konuştuğu verinin şekli.
- **Intersection type** (`DraftState & { … }`): iki tipin alanlarını birleştirmek.
- **Type alias re-export** (`export type { MetricFormat }`).

## Bağlantılı dosyalar
- `browserApi.ts`, `serverApi.ts` ve panelin bütün bileşenleri
- `my-website-docs/phases/phase-5b-admin-api.md` → "API sözleşmesi"
