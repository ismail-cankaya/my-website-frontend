# `src/features/home/components/ClosingCta.tsx`

> **Özet:** Ana sayfanın son bölümü: büyük bir davet cümlesi, kısa açıklama ve iletişim sayfasına giden tek buton.

## Ne işe yarar?
**CTA (Call to Action)**, ziyaretçiye sayfanın sonunda ne yapabileceğini söyleyen bölümdür. Kurumsal bir sitede bu iletişime geçmektir.

## Kod üzerinden açıklama
```tsx
<Reveal><h2 className="h1">...</h2></Reveal>
<Reveal index={1}>...</Reveal>
<Reveal index={2}>...</Reveal>
```
Üç parça 80ms arayla belirir (stagger). HTML'de `h2`'dir (sayfanın ikinci seviye başlığı), görünümde `h1` boyutundadır: seviye anlamı, sınıf görünümü belirler.

## Kullanılan kavramlar
- **Call to Action**, **Stagger**, **Heading level ≠ visual size**

## Bağlantılı dosyalar
- `ClosingCta.module.css`, `src/components/motion/Reveal.tsx`, `src/components/ui/Button.tsx`

## Dikkat
- İletişim sayfası Phase 3b'de gelecek; o zamana kadar buton 404 sayfasına gider.
