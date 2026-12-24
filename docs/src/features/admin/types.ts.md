# `src/features/admin/types.ts`

> **Özet:** Admin API'sinin TypeScript sözleşmesi: bir taslağın durumu (`DraftState`), proje taslağının içeriği (`ProjectDraftContent`), listedeki özet (`AdminProjectSummary`), yazı taslağı ve özeti (`PostDraftContent`, `AdminPostSummary`, Phase 6b), giriş yapan admin (`AdminUser`) ve formların uzunluk sınırları.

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

## Yazılar (Phase 6b)
Backend karşılıkları: `posts.admin.types.ts`, `posts.draft.schema.ts`.
```ts
export type PostDraftContent = {
  type: PostType;              // "blog" | "news", sitenin kendi tipi
  cover: MockVisual | null;    // kapak çizimi; yarım taslakta seçilmemiş olabilir
  translations: Record<AppLocale, PostDraftTranslation>;
};
```
`PostDraftTranslation.body` sitenin `PostBody` tipidir (`features/posts/types.ts`): editörün ürettiği belge, sitenin çizdiği belgeyle aynı şekildedir. `PostTextField` formda düz metin kutusu olan alanlar (başlık, adres, özet, yazar); etiketler ve gövde kendi bileşenleriyle girilir.

`POST_LIMITS` (10 etiket, etiket başına 40 karakter, görsel alt yazısı 300, bağlantı adresi 2000) ve `POST_TEXT_LIMITS` backend'deki `MAX` ve `richText.schema.ts` sınırlarıdır.

## Phase 7b: yüklenen görseller
`MediaItem`, yükleme sınırları ve dosya türleri eklendi; proje ve yazı taslaklarına `image`, `imageAlt`, projeye `links` geldi.

## Phase 7c
`AdminMessage` ve `MessagesMeta` eklendi.

## Phase 7d–7e: kişisel site
Profil türleri ve sınırları eklendi.

## Kullanılan kavramlar
- **Contract types** (sözleşme tipleri): iki uygulamanın konuştuğu verinin şekli.
- **Intersection type** (`DraftState & { … }`): iki tipin alanlarını birleştirmek.
- **Type alias re-export** (`export type { MetricFormat }`).

## Bağlantılı dosyalar
- `browserApi.ts`, `serverApi.ts` ve panelin bütün bileşenleri
- `my-website-docs/phases/phase-5b-admin-api.md` → "API sözleşmesi"
