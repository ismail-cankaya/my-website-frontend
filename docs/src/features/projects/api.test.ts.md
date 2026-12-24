# `src/features/projects/api.test.ts`

> **Özet:** Proje facade'ının testleri, sahte bir API ile: doğru adres ve dil sorulur, öne çıkanlar en çok üç, slug adreste kodlanır (`görev takibi` → `g%C3%B6rev%20takibi`), `404` → `null`, `500` yukarı fırlar, son projeden sonra ilki gelir, bütün dillerin slug'ları listelenir.

## Nasıl çalışır?
- `fetch` sahte bir fonksiyonla değiştirilir (`vi.stubGlobal`): `/api/v1/projects` için küçük bir liste, `/projects/:slug` için testin seçtiği cevap. Test ağ isteği yapmaz.
- `next/cache` taklit edilir (`vi.mock`): Next.js dışında önbellek yoktur, `cacheLife` ve `cacheTag` yalnızca var olmalı. `"use cache"` satırı Next.js dışında sıradan bir metindir.
- Test verisi testin içinde kurulur (**test fixture**); backend'in örnek verisi değişse de bu testler etkilenmez.

Facade'ın sözünü (davranışını) kayıt altına alır: **contract test**.

## Phase 7d–7e: kişisel site
`next` boş olabilir.

## Bağlantılı dosyalar
- `api.ts`
