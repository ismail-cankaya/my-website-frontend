# `src/lib/i18n/routing.ts`

> **Özet:** Sitenin dillerini, varsayılan dili ve her sayfanın iki dildeki adresini tanımlayan tek dosya. `/tr/projeler` ile `/en/projects`'in aynı sayfa olduğunu burası söyler.

## Ne işe yarar?
Proxy, navigasyon fonksiyonları (`Link`, `redirect`), kök layout ve dil değiştirici aynı bilgiye ihtiyaç duyar. Bilgi tek yerde durursa yeni bir dil ya da sayfa eklemek tek satırlık iş olur. Bu ilkenin adı **Single Source of Truth** (tek doğruluk kaynağı).

Phase 3a'da adresler de dile göre değişir oldu (Karar B, `my-website-docs/phases/phase-3a-home-projects.md`):

| Klasör (iç ad) | Türkçe adres | İngilizce adres |
|---|---|---|
| `/projects` | `/tr/projeler` | `/en/projects` |
| `/projects/[slug]` | `/tr/projeler/gorev-takibi` | `/en/projects/task-tracker` |
| `/blog/[slug]` (Phase 3b) | `/tr/blog/monolitten-servislere-gecis` | `/en/blog/from-monolith-to-modules` |
| `/news` | `/tr/haberler` | `/en/news` |
| `/news/[slug]` (Phase 3b) | `/tr/haberler/saha-ekibi-yeni-surum` | `/en/news/field-crew-new-release` |
| `/about` | `/tr/hakkimda` | `/en/about` |
| `/contact` | `/tr/iletisim` | `/en/contact` |
| `/preview/projects/[id]` | `/tr/preview/projects/…` | `/en/preview/projects/…` |
| `/preview/posts/[id]` | `/tr/preview/posts/…` | `/en/preview/posts/…` |

## Nasıl çalışır? (adım adım)
1. `src/app` içindeki klasörler tek dilde kalır: `projects`, `[slug]`. Bunlara **iç ad** (internal pathname) denir.
2. Ziyaretçi `/tr/projeler` yazar. Proxy, `pathnames` tablosuna bakar ve isteği içeride `/tr/projects` klasörüne yönlendirir. Buna **rewrite** denir: adres çubuğu değişmez.
3. Kod içinde her zaman iç ad kullanılır: `<Link href="/projects">`. `Link`, aktif dile göre doğru adresi kendisi yazar.
4. `/tr/projects` gibi "yanlış dildeki" bir adres açılırsa proxy ziyaretçiyi `/tr/projeler`'e **redirect** (yönlendirme) eder.

## Kod üzerinden açıklama
```ts
export const LOCALES = ["tr", "en"] as const;
export type AppLocale = (typeof LOCALES)[number];
```
`as const` olmadan TypeScript bu diziyi `string[]` sanır. `as const` ile tipi `readonly ["tr", "en"]` olur. `(typeof LOCALES)[number]` "dizinin herhangi bir elemanının tipi" demektir: `"tr" | "en"`.

```ts
pathnames: {
  "/": "/",
  "/projects": { tr: "/projeler", en: "/projects" },
  "/projects/[slug]": { tr: "/projeler/[slug]", en: "/projects/[slug]" },
```
Sol taraf iç ad, sağ taraf ziyaretçinin gördüğü adres. Tek bir metin (`"/blog"`) iki dilde de aynı demektir. `[slug]` bir yer tutucudur; `Link`'e `params: { slug: "gorev-takibi" }` verilince doldurulur. Slug'ın kendisinin dile göre değişmesini bu dosya değil, `features/projects/api.ts` ve `features/posts/api.ts` yönetir.

**Phase 3b:** Yazı detayları kum temalı `(sand)` grubundadır, listeler lacivert `(navy)` grubunda. Route grupları adrese yansımadığı için bu tabloyu etkilemez; `/blog` ve `/blog/[slug]` farklı gruplarda yaşayabilir.

```ts
export type AppPathname = keyof typeof routing.pathnames;
```
Geçerli iç adların listesi bir tip olarak dışarı verilir: `"/" | "/projects" | ...`. `<Link href="/projelerr">` gibi bir yazım hatası TypeScript hatası olur.

```ts
export function isAppLocale(value: string | undefined): value is AppLocale {
```
Bu bir **type guard** (tip koruyucu). `true` dönerse TypeScript `value`'nun artık `AppLocale` olduğunu bilir. Adresten gelen ve her şey olabilecek bir metni güvenli bir dil koduna çevirmek için kullanılır.

## Phase 7c
`/privacy` adresi eklendi: `/tr/gizlilik`, `/en/privacy`.

## Phase 7d–7e: kişisel site
Türkçe hakkımda adresi `/hakkimda` oldu.

## Phase 8: SEO ve erişilebilirlik
`alternateLinks` kapatıldı: proxy, projelerin dile göre değişen adreslerini bilmediği için arama motorlarına yanlış bağlantı gönderiyordu.

## Kullanılan kavramlar
- **Single Source of Truth**
- **Localized pathnames:** Aynı sayfanın her dilde kendi kelimeleriyle adreslenmesi. Arama motorlarında o dilde aranan kelimeyle eşleşir.
- **Rewrite / Redirect:** Rewrite adresi değiştirmeden içeride başka sayfayı gösterir; redirect tarayıcıya "şu adrese git" der.
- **Type guard / Literal types**

## Bağlantılı dosyalar
- `src/proxy.ts`: bu tabloyla rewrite ve redirect yapar
- `src/lib/i18n/navigation.ts`: `Link`, `redirect`, `getPathname`
- `src/components/layout/LanguageSwitcher.tsx`, `src/lib/i18n/alternates.ts`
- `src/lib/i18n/routing.test.ts`: testleri

## Dikkat
- Yeni bir sayfa eklenince önce buraya iç adı ve iki dildeki adresi yazılır; yoksa `Link` o adresi kabul etmez.
- Yeni dil eklenirse `messages/<dil>.json`, `siteConfig.location` ve buradaki her adresin yeni dil karşılığı eklenmelidir.
- Türkçe adreslerde ASCII harf kullanılır (`hakkimda`, `iletisim`): `ı`, `ş` gibi harfler adreste `%C4%B1` şeklinde kodlanıp okunmaz hale gelir.

## Önizleme adresi (Phase 6)
`/preview/projects/[id]` ve `/preview/posts/[id]` (Phase 6b) giriş yapmış admin'lerin taslak önizlemesidir. İki dilde aynı yazılır (`id` dilden bağımsız). Sitenin dil ağacında durduğu için sitenin çevirileri, teması ve dil düğmesi önizlemede de çalışır; `proxy.ts` çerezi olmayanı giriş sayfasına gönderir.
