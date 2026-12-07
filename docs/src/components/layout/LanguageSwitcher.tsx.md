# `src/components/layout/LanguageSwitcher.tsx`

> **Özet:** Header'daki "TR / EN" seçicisi. Dil değişse de ziyaretçi aynı sayfada kalır: `/tr/projects` → `/en/projects`.

## Ne işe yarar?
Ziyaretçi dili değiştirdiğinde ana sayfaya atılmaz. next-intl seçilen dili bir çereze (`NEXT_LOCALE`) yazar; ziyaretçi sonraki gelişinde `/` adresine girerse proxy onu bu dile yönlendirir.

## Kod üzerinden açıklama
```tsx
const pathname = usePathname();      // "/projects" (dil ön eki olmadan)
<Link href={pathname} locale={locale}>
```
Aynı yol, farklı dil. `usePathname` bizim `navigation.ts` dosyamızdan gelir; Next.js'inkinden farkı dil ön ekini çıkarmasıdır.

```tsx
lang={locale}
hrefLang={locale}
aria-label={t(locale)}
aria-current={isCurrent ? "true" : undefined}
```
- `lang`: ekran okuyucu "EN"i İngilizce telaffuzla okur.
- `hrefLang`: arama motorlarına bağlantının hangi dilde bir sayfaya gittiğini söyler.
- `aria-label`: "TR" kısaltması yerine "Türkçe" okunur.
- `aria-current`: hangi dilin seçili olduğunu bildirir; CSS de seçili dili bununla vurgular.

```tsx
{LOCALES.map((locale) => ...)}
```
Seçenekler `routing.ts`'teki listeden üretilir. Yeni dil eklenince bu bileşene dokunmak gerekmez.

## Kullanılan kavramlar
- **Client Component**, **i18n (internationalization)**, **ARIA**, **hreflang (SEO)**

## Bağlantılı dosyalar
- `LanguageSwitcher.module.css`, `LanguageSwitcher.test.tsx`
- `src/lib/i18n/navigation.ts`, `src/lib/i18n/routing.ts`
