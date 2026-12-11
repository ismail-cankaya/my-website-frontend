# Frontend Kod Rehberleri

Bu klasörde frontend'deki **her kod dosyası** için Türkçe bir rehber bulunur. Her rehber önce dosyanın ne yaptığını kısaca, sonra nasıl çalıştığını kod alıntılarıyla ayrıntılı anlatır ve kullanılan kavramların adlarını verir.

## Rehber nasıl bulunur?
Rehberin yolu, kod dosyasının yolunun aynısıdır; sonuna `.md` eklenir.

| Kod dosyası | Rehberi |
|---|---|
| `src/components/ui/Button.tsx` | `docs/src/components/ui/Button.tsx.md` |
| `src/components/ui/Button.module.css` | `docs/src/components/ui/Button.module.css.md` |
| `next.config.ts` | `docs/next.config.ts.md` |

## Nereden başlamalı? (önerilen okuma sırası)
Projeyi ilk kez okuyorsan bu sırayla git; her adım bir öncekinin üstüne kurulur.

1. **İstek nasıl karşılanıyor?** `src/proxy.ts` → `src/lib/i18n/routing.ts` → `src/lib/i18n/request.ts`
2. **Sayfa nasıl kuruluyor?** `src/app/[locale]/layout.tsx` → `src/app/[locale]/(navy)/layout.tsx` → `src/components/layout/PageShell.tsx`
3. **Tasarım koda nasıl geçti?** `src/styles/tokens.css` → `src/styles/themes.css` → `src/styles/globals.css`
4. **Bir bileşen nasıl yazılır?** `src/components/ui/Button.tsx` → `Button.module.css` → `Button.test.tsx`
5. **Hareket nasıl yönetiliyor?** `src/components/motion/LineReveal.tsx` → `Reveal.tsx` → `PageTransition.tsx`
6. **Etkileşimli bileşen:** `src/components/layout/SiteHeader.tsx` → `src/lib/hooks/useScrolled.ts`
7. **Bir özellik bölümü:** `src/features/home/components/Hero.tsx`
8. **Veri nereden geliyor? (Phase 7a)** `src/features/projects/types.ts` → `api.ts` → `src/lib/public-api.ts` → `src/lib/api-client.ts`; önbellek: `src/lib/content-cache.ts`, `src/app/admin/site-content/route.ts`
9. **Dinamik sayfa ve dile göre adres:** `src/app/[locale]/(navy)/projects/[slug]/page.tsx` → `src/components/layout/LanguageSwitcher.tsx` → `src/lib/i18n/alternates.ts`
10. **Kaydırmaya bağlı hareket:** `src/components/motion/HeroParallax.tsx` → `ScaleOnScroll.tsx` → `StickyStory.tsx` → `CountUp.tsx`
11. **Yazı gövdesi ve güvenlik (Phase 3b):** `src/features/posts/types.ts` → `components/ArticleBody.tsx` → `components/RichText.tsx` → `components/ArticlePage.tsx`
12. **Form ve Server Action (Phase 3b):** `src/features/contact/schema.ts` → `actions.ts` → `components/ContactForm.tsx` → `src/components/ui/TextField.tsx`
13. **Kalite araçları:** `eslint.config.mjs` → `vitest.config.mts` → `playwright.config.ts` → `scripts/check-docs.mjs`

## Kurallar
- Kod dosyası eklenince veya değişince rehberi **aynı commit'te** yazılır/güncellenir.
- `npm run docs:check` rehberi olmayan dosyayı bulur; her commit öncesi otomatik çalışır.
- Şablon: `my-website-docs/templates/code-guide-template.md`
- Kapsam dışı: JSON veri dosyaları (`src/messages/*.json`), otomatik üretilen dosyalar (`next-env.d.ts`).

## Ekran görüntüleri
`screens/` klasöründe her phase sonunda alınan masaüstü ve mobil görüntüler durur.
