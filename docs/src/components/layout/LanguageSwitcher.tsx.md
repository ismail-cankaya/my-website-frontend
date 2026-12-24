# `src/components/layout/LanguageSwitcher.tsx`

> **Özet:** Header'daki "TR / EN" seçicisi. Dil değişse de ziyaretçi aynı sayfada kalır: `/tr/projeler` → `/en/projects`, `/tr/projeler/gorev-takibi` → `/en/projects/task-tracker`.

## Ne işe yarar?
Ziyaretçi dili değiştirdiğinde ana sayfaya atılmaz. next-intl seçilen dili bir çereze (`NEXT_LOCALE`) yazar; ziyaretçi sonraki gelişinde `/` adresine girerse proxy onu bu dile yönlendirir.

## Nasıl çalışır? (adım adım)
1. `usePathname()` adresi dil ön eki olmadan ve **iç adla** verir: `/tr/projeler/gorev-takibi` için `"/projects/[slug]"`.
2. `useParams()` adresteki değerleri verir: `{ locale: "tr", slug: "gorev-takibi" }`.
3. İkisi birlikte `Link`'e verilir; `Link` hedef dilin adres tablosuna bakar ve `/en/projects/gorev-takibi` yazar.
4. Slug İngilizcede yoksa proje sayfası ziyaretçiyi `/en/projects/task-tracker`'a yönlendirir (`projects/[slug]/page.tsx`). Slug'ı çevirmek dil seçicinin değil, sayfanın işidir; dil seçici hangi sayfada olduğunu bilmek zorunda kalmaz.

## Kod üzerinden açıklama
```tsx
const pathname = usePathname();   // "/projects/[slug]"
const params = useParams();       // { locale: "tr", slug: "gorev-takibi" }
const href = { pathname, params } as LinkHref;
```
Phase 2'de `href={pathname}` yetiyordu, çünkü adresler iki dilde aynıydı. Dile göre adreslerde iç ad ve parametreler ayrı verilmelidir.

`as LinkHref` bir **type assertion**'dır: "bu değerin tipini ben biliyorum" demek. TypeScript, `usePathname`'in döndürdüğü iç ad ile `useParams`'ın döndürdüğü değerlerin birbirine uyduğunu kanıtlayamaz; ikisi aynı adresten geldiği için her zaman uyarlar. Assertion bilinçli ve yorumla açıklanmış tek yerdir. Var olmayan bir adreste (404) `usePathname` adresi olduğu gibi döndürür ve `Link` onu değiştirmeden kullanır.

```tsx
lang={locale}
hrefLang={locale}
aria-label={t(locale)}
aria-current={isCurrent ? "true" : undefined}
```
- `lang`: ekran okuyucu "EN"i İngilizce telaffuzla okur.
- `hrefLang`: bağlantının hangi dilde bir sayfaya gittiğini söyler.
- `aria-label`: "TR" kısaltması yerine "Türkçe" okunur.
- `aria-current`: hangi dilin seçili olduğunu bildirir; CSS de seçili dili bununla vurgular.

## Phase 8: SEO ve erişilebilirlik
Erişilebilir ad görünen harflerle başlar ("TR, Türkçe").

## Kullanılan kavramlar
- **Client Component**, **i18n**, **Localized pathnames**
- **Type assertion** (ve neden az kullanılmalı)
- **Separation of concerns:** Slug çevirisi sayfada, dil seçimi burada.
- **ARIA**, **hreflang**

## Bağlantılı dosyalar
- `LanguageSwitcher.module.css`, `LanguageSwitcher.test.tsx`
- `src/lib/i18n/navigation.ts`, `src/lib/i18n/routing.ts`
- `src/app/[locale]/(navy)/projects/[slug]/page.tsx`: yanlış dildeki slug'ı yönlendirir

## Dikkat
- Bağlantı önce yanlış dildeki slug'a gider, sonra 307 ile doğru adrese yönlenir: bir ara adım. Ziyaretçi bunu fark etmez. Arama motorları ise iki dilin doğru adreslerini `hreflang` etiketlerinden öğrenir.
