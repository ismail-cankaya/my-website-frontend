# `src/lib/static-params.ts`

> **Özet:** `generateStaticParams` için slug listesi: her slug bir kez; liste boşsa tek bir yer tutucu (`"_"`).

## Neden yer tutucu?
Cache Components açıkken boş bir `generateStaticParams` derlemeyi durdurur (`empty-generate-static-params`). İlk kurulumda (henüz yayında proje ya da yazı yokken) site yine derlenebilsin diye tek bir yer tutucu slug verilir. API o slug'ı tanımaz, sayfası 404'tür. Sonra yayınlanan içeriğin sayfası ilk ziyarette üretilir.

## Bağlantılı dosyalar
- `static-params.test.ts`, `src/app/[locale]/(navy)/projects/[slug]/page.tsx`, `src/features/posts/articleRoute.ts`
