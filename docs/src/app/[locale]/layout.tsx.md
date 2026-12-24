# `src/app/[locale]/layout.tsx`

> **Özet:** Uygulamanın kök layout'u: `<html>` ve `<body>` yalnızca burada üretilir. Fontları, global stilleri, çeviri sağlayıcısını, hareket ayarlarını ve yumuşak kaydırmayı yükler; iki dilin sayfalarını önceden üretir.

## Ne işe yarar?
Bütün sayfalar bu dosyanın içinde render edilir. Klasör adı `[locale]` olduğu için adresteki ilk parça (`tr` veya `en`) bu layout'un parametresidir ve **kök parametre** olur.

## Nasıl çalışır? (adım adım)
1. **Derlemede:** `generateStaticParams` `[{locale:"tr"}, {locale:"en"}]` döndürür; Next.js iki dilin sayfalarını hazır HTML olarak üretir.
2. `generateMetadata` sayfa başlığını ve açıklamasını hazırlar (`<title>`, `<meta name="description">`).
3. `RootLayout` dili `next/root-params` ile okur. Geçersizse 404 gösterilir.
4. `<html lang="tr">` ve font değişkenleri yazılır.
5. İçerik sırasıyla `NextIntlClientProvider` → `MotionProvider` → `SmoothScroll` ile sarılır.

## Kod üzerinden açıklama
```tsx
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
```
**Static Site Generation (SSG):** sayfalar her istekte değil, derlemede bir kez üretilir. Cache Components açıkken kök parametre için bu fonksiyon zorunludur.

```tsx
title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
```
Alt sayfalar yalnızca kendi başlığını verir ("Projeler"); tarayıcı sekmesinde "Projeler · İsmail Çankaya" görünür. `%s` alt sayfanın başlığıyla değiştirilir.

```tsx
const locale = await getRootLocale();
if (!isAppLocale(locale)) notFound();
```
Önce doğrula, sonra kullan (**fail fast**). Proxy normalde geçersiz dili engeller; bu satır ikinci güvenlik katmanıdır (**defense in depth**).

```tsx
<html lang={locale} className={fontVariables}>
```
`lang` ekran okuyucuların doğru telaffuzu, tarayıcının doğru heceleme/büyük harf kuralları (`i` → `İ`) ve arama motorları için gereklidir.

```tsx
<NextIntlClientProvider>
```
Client Component'lerin (`SiteHeader`, `LanguageSwitcher`) `useTranslations` kullanabilmesi için çevirileri istemci tarafına taşır. next-intl 4'te mesajlar `request.ts`'ten otomatik alınır, ayrıca prop geçmek gerekmez.

## Kullanılan kavramlar
- **Root layout**, **Dynamic segment `[locale]`**, **Root params**
- **SSG (`generateStaticParams`)**, **Metadata API**, **Provider pattern**
- **Fail fast**, **Defense in depth**

## Bağlantılı dosyalar
- `src/lib/i18n/request.ts`, `src/styles/fonts.ts`, `src/styles/globals.css`
- `src/components/motion/MotionProvider.tsx`, `SmoothScroll.tsx`
- `(navy)/layout.tsx`, `(sand)/layout.tsx`

## Dikkat
- Uygulamada ayrı bir `app/layout.tsx` yoktur; kök layout budur. `<html>` ve `<body>` başka hiçbir dosyada yazılmaz.
