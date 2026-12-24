# `src/lib/i18n/alternates.ts`

> **Özet:** Bir sayfanın her dildeki adresini toplayıp arama motorları için `canonical` ve `hreflang` bağlantılarını üretir.

## Ne işe yarar?
Google `/tr/projeler/gorev-takibi` ile `/en/projects/task-tracker`'ın aynı içerik olduğunu kendiliğinden bilemez. Sayfanın `<head>` bölümüne şu etiketler eklenir:
```html
<link rel="canonical" href=".../tr/projeler/gorev-takibi">
<link rel="alternate" hreflang="tr" href=".../tr/projeler/gorev-takibi">
<link rel="alternate" hreflang="en" href=".../en/projects/task-tracker">
```
- **canonical:** "Bu sayfanın asıl adresi budur." Aynı içerik farklı adreslerden açılabildiğinde tekrar sayılmasını önler.
- **hreflang:** "Bu sayfanın diğer dildeki karşılığı şudur." Arama sonuçlarında ziyaretçiye kendi dilindeki sürüm gösterilir.

## Nasıl çalışır? (adım adım)
1. Sayfa, `generateMetadata` içinde `buildAlternates(locale, hrefFor)` çağırır.
2. `hrefFor`, her dil için sayfanın iç adresini döndüren küçük bir fonksiyondur. Proje sayfasında her dilin slug'ı farklı olduğu için tek bir adres yetmez.
3. Her dil için next-intl'in `getPathname` fonksiyonu gerçek adresi yazar: `/projects/[slug]` + `en` + `task-tracker` → `/en/projects/task-tracker`.
4. Sonuç Next.js'in Metadata biçimindeki `alternates` alanıdır. Next.js bunu `<link>` etiketlerine çevirir ve kök layout'taki `metadataBase` ile tam adrese tamamlar.

## Kod üzerinden açıklama
```ts
export function buildAlternates(
  currentLocale: AppLocale,
  hrefFor: (locale: AppLocale) => Href,
): Metadata["alternates"] {
```
İkinci parametre bir fonksiyon: buna **callback** (geri çağırma) denir. Ana sayfa `() => "/"` verir, proje sayfası `(language) => ({ pathname: "/projects/[slug]", params: { slug: project.slugs[language] } })` verir. Aynı yardımcı iki durumda da çalışır.

```ts
type Href = Parameters<typeof getPathname>[0]["href"];
```
Tipi elle yazmak yerine `getPathname`'in kabul ettiği `href` tipinden türetir. next-intl güncellenince tip kendiliğinden uyumlu kalır.

## Phase 8: SEO ve erişilebilirlik
`x-default` eklendi: dili ne Türkçe ne İngilizce olan ziyaretçi için.

## Kullanılan kavramlar
- **SEO: canonical ve hreflang**
- **Higher-order function / callback**
- **Utility types:** `Parameters<...>` bir fonksiyonun parametre tiplerini verir.

## Bağlantılı dosyalar
- `src/app/[locale]/(navy)/page.tsx`, `projects/page.tsx`, `projects/[slug]/page.tsx`: kullananlar
- `src/app/[locale]/layout.tsx`: `metadataBase` (adreslerin başına eklenen site adresi)
- `e2e/projects.spec.ts`: etiketlerin testi

## Dikkat
- Adresler `NEXT_PUBLIC_SITE_URL` ile tamamlanır. Canlıda bu değişken gerçek alan adına ayarlanmazsa etiketler `localhost`'u gösterir.
