# `src/components/motion/ScaleOnScroll.tsx`

> **Özet:** İçindeki ürün görselini, ekrana girerken %86'dan %100'e büyütür. Ekran yaklaşıyormuş hissi verir.

## Nasıl çalışır? (adım adım)
1. `offset: ["start end", "end 0.9"]`: görselin üst kenarı ekranın altına değdiğinde ilerleme 0, alt kenarı ekranın %90'ına geldiğinde 1.
2. `useTransform(scrollYProgress, [0, 0.6], [0.86, 1])`: ilerlemenin %60'ında tam boyuta ulaşır. Böylece görsel ekranın ortasına gelmeden büyümesi biter ve rahat incelenir.
3. `transformOrigin: "center top"`: büyüme üst kenardan aşağı doğru olur; görsel başlığa doğru kaymaz.

## Kod üzerinden açıklama
```tsx
data-motion
style={{ scale, transformOrigin: "center top" }}
```
Herkes için aynı element çizilir. Hareket azaltılmışsa `globals.css`'teki `[data-motion]` kuralı `transform: none !important` ile görseli tam boyutta tutar. Neden bileşen içinde `useReducedMotion` ile ayrılmadığı `Reveal.tsx.md`'de anlatılıyor (hydration mismatch).

## Kullanılan kavramlar
- **Scroll-linked animation, MotionValue**
- **transform-origin:** Ölçeklemenin hangi noktaya göre yapılacağı.

## Bağlantılı dosyalar
- `src/features/home/components/Showcase.tsx`, `src/features/projects/components/ProjectVisual.tsx`
- `my-website-docs/decisions/006-motion.md` (ScaleOnScroll)

## Dikkat
- Ölçek 1'in altında kaldığı için taşma yaratmaz; 1'in üstüne çıkarılırsa mobilde yatay kaydırma çubuğu oluşabilir.
