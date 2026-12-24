# `src/app/[locale]/(navy)/contact/page.tsx`

> **Özet:** İletişim sayfası: `/tr/iletisim`, `/en/contact`. Başlık, form ve iletişim bilgileri.

## Ne işe yarar?
Sayfanın kendisi statik olarak üretilir; form gönderildiğinde Server Action çalışır. JavaScript kapalıyken form normal bir POST ile bu adrese gönderilir, Next.js action'ı çalıştırıp sonucu gösteren sayfayı döndürür.

## Kod üzerinden açıklama
```tsx
<ContactIntro />
<ContactSection />
```
Sayfa yalnızca iki bölümü sıraya koyar; form mantığı `features/contact/`'tadır.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Thin pages**, **Server Actions**, **Static rendering + dynamic action**

## Bağlantılı dosyalar
- `src/features/contact/components/ContactIntro.tsx`, `ContactSection.tsx`, `src/features/contact/actions.ts`
