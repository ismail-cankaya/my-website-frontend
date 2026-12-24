# `src/app/admin/layout.tsx`

> **Özet:** Admin panelinin kök layout'u: kendi `<html lang="tr">`'si, kum zemin (`data-theme="sand"`), fontlar, çeviri sağlayıcısı. Panel `[locale]` klasörünün dışında olduğu için sitenin kök layout'unu kullanmaz.

## Ne işe yarar?
Next.js'te `<html>` ve `<body>`'yi yalnızca **kök layout** çizer. Site için kök layout `app/[locale]/layout.tsx`'tir ve adresin başındaki dili (`/tr`, `/en`) okur. Panelin adresinde dil yoktur (`/admin/...`), bu yüzden kendi kök layout'u vardır. Projede artık iki kök layout var (**multiple root layouts**); aralarında geçiş tam sayfa yüklemesidir.

## Nasıl çalışır? (adım adım)
1. `generateMetadata`: sekme başlığı "Sayfa · İsmail Çankaya · Yönetim" biçiminde; `robots: noindex, nofollow` paneli arama motorlarından uzak tutar.
2. `<body data-theme="sand">`: bütün renk token'ları kum temasına göre (Karar 005: admin = kum).
3. `NextIntlClientProvider`: tarayıcıdaki bileşenler (`useTranslations`) metinlere ulaşır. Metinler `request.ts`'ten gelir; panelde site metinleri + `admin` metinleri.
4. `MotionProvider`: animasyonlar "hareketi azalt" ayarına uyar. `SmoothScroll` (Lenis) **yok**: panel bir çalışma ekranı, hikâye sayfası değil.

## Kullanılan kavramlar
- **Root layout**, **multiple root layouts**, **metadata** (`robots`).

## Bağlantılı dosyalar
- `src/app/[locale]/layout.tsx` (sitenin kök layout'u), `src/lib/i18n/request.ts`, `src/messages/admin.tr.json`
