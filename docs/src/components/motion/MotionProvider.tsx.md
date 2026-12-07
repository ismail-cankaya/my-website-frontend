# `src/components/motion/MotionProvider.tsx`

> **Özet:** Motion kütüphanesinin bütün animasyonlarına "kullanıcının hareket tercihine uy" ayarını tek seferde veren sarmalayıcı.

## Ne işe yarar?
Kök layout bütün siteyi bununla sarar. Böylece Motion ile yazılan her animasyon, işletim sisteminde "hareketi azalt" seçilmişse kendiliğinden sadeleşir. Her bileşende ayrıca kontrol yazmak gerekmez.

## Kod üzerinden açıklama
```tsx
"use client";
```
Bu dosya tarayıcıda çalışır (**Client Component**). `MotionConfig` React Context kullanır; Context ise yalnızca istemci tarafında çalışır.

```tsx
<MotionConfig reducedMotion="user">{children}</MotionConfig>
```
`reducedMotion="user"`: kullanıcının sistem ayarını takip et. Ayar açıksa konum ve ölçek animasyonları (`transform`) kapanır.

**Server ve Client bileşenleri birlikte:** `children` sunucuda üretilmiş bileşenler olabilir. Client bileşeni bunları yalnızca yerleştirir, içlerini değiştirmez. Bu yüzden siteyi bir Client Provider ile sarmak, sitenin tamamını tarayıcı koduna çevirmez.

## Kullanılan kavramlar
- **Provider pattern / React Context:** Bir ayarı ağacın tamamına, prop geçirmeden ulaştırmak.
- **Client Component (`"use client"`)**
- **Accessibility: prefers-reduced-motion**

## Bağlantılı dosyalar
- `src/app/[locale]/layout.tsx`, `Reveal.tsx`
