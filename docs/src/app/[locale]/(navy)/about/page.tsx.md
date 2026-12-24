# `src/app/[locale]/(navy)/about/page.tsx`

> **Özet:** Hakkımızda sayfası: `/tr/hakkimizda`, `/en/about`.

## Ne işe yarar?
Bölümleri sıraya koyar: başlık → ifade (kaydırdıkça aydınlanan kelimeler) → ilkeler → rakamlar → çalışma biçimi (sabitlenen anlatım) → kapanış çağrısı. Gerçek kişi bilgisi olmadığı için ekip bölümü yoktur; şirket kurulunca eklenecek (plan).

## Kod üzerinden açıklama
```tsx
import { ClosingCta } from "@/features/home/components/ClosingCta";
```
Kapanış çağrısı ana sayfadakiyle aynıdır ("Birlikte bir şey inşa edelim" → iletişim). Özellikler birbirini içe aktarmaz; ama **sayfalar** farklı özelliklerin bileşenlerini bir araya getirebilir (ana sayfa da projeler ve yazılar özelliklerini kullanır).

## Phase 7c
Uydurma rakamlar bölümü (`AboutStats`) kaldırıldı.

## Kullanılan kavramlar
- **Thin pages**, **Page-level composition**, **Metadata API**

## Bağlantılı dosyalar
- `src/features/about/components/`, `src/features/home/components/ClosingCta.tsx`
