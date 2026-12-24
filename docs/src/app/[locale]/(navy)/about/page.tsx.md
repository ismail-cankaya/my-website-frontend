# `src/app/[locale]/(navy)/about/page.tsx`

> **Özet:** Hakkımda sayfası: `/tr/hakkimda`, `/en/about`.

## Ne işe yarar?
Bölümleri sıraya koyar: kişi (ad, unvan, bağlantılar, CV, fotoğraf) → tanıtım → ifade (kaydırdıkça aydınlanan kelimeler) → yetkinlikler → zaman çizelgesi → ilkeler → kapanış çağrısı. Panelde doldurulmayan bölümler görünmez.

## Kod üzerinden açıklama
```tsx
import { ClosingCta } from "@/features/home/components/ClosingCta";
```
Kapanış çağrısı ana sayfadakiyle aynıdır ("Birlikte bir şey yapalım" → iletişim). Özellikler birbirini içe aktarmaz; ama **sayfalar** farklı özelliklerin bileşenlerini bir araya getirebilir (ana sayfa da projeler ve yazılar özelliklerini kullanır).

## Phase 7d–7e: kişisel site
Sayfa profilden beslenir: tanıtım, yetkinlikler, zaman çizelgesi. `AboutIntro` ve `HowWeWork` kaldırıldı.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Thin pages**, **Page-level composition**, **Metadata API**

## Bağlantılı dosyalar
- `src/features/about/components/`, `src/features/home/components/ClosingCta.tsx`
