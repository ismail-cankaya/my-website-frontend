# `src/features/admin/projectDraft.ts`

> **Özet:** Yeni bir projenin boş taslağı (`emptyProjectContent`): bütün anahtarlar var, hiçbir şey doldurulmamış.

## Ne işe yarar?
"Yeni proje" butonu bu içerikle `POST /api/v1/admin/projects` çağırır. API'nin taslak kontrolü **gevşektir** (Phase 5b): boş metinler, `null` yıl ve çizim, boş listeler kabul edilir; ama şeklin bütün anahtarları bulunmalıdır. Bu fonksiyon o şekli üretir. Yayınlamak için eksikler sonra doldurulur.

## Kod üzerinden açıklama
```ts
translations: { tr: emptyTranslation(), en: emptyTranslation() },
```
Her çağrı **yeni** nesneler üretir (sabit bir nesne paylaşılmaz). Paylaşılsaydı bir formda yapılan değişiklik öteki yeni projeye sızabilirdi; testi bunu sınar.

## Phase 7b: yüklenen görseller
Yeni taslakta görsel yok, bağlantılar boş.

## Bağlantılı dosyalar
- `types.ts` (`ProjectDraftContent`), `components/NewProjectButton.tsx`, `projectDraft.test.ts`
