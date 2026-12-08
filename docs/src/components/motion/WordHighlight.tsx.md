# `src/components/motion/WordHighlight.tsx`

> **Özet:** Büyük bir paragrafın kelimelerini, sayfa kaydırıldıkça soldan sağa birer birer aydınlatır. Okuma hızına eşlik eden bir vurgu.

## Ne işe yarar?
Karar 006'daki "kelime kelime aydınlanan metin". Ana sayfadaki ifade bölümünde (`Statement`) kullanılır.

## Nasıl çalışır? (adım adım)
1. `useScroll({ target, offset: ["start 0.85", "end 0.6"] })`: paragrafın üst kenarı ekranın %85'ine geldiğinde ilerleme 0, alt kenarı %60'a geldiğinde 1 olur.
2. Metin boşluklardan kelimelere bölünür.
3. 30 kelimelik bir metinde her kelimeye ilerlemenin 1/30'luk dilimi düşer: 1. kelime 0–0.033, 2. kelime 0.033–0.066...
4. Her kelime (`Word`) kendi diliminde saydamlığını `0.18 → 1` yapar.

## Kod üzerinden açıklama
```tsx
function Word({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [DIM_OPACITY, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}
```
Her kelime ayrı bir bileşen, çünkü **React Hooks kuralı** gereği `useTransform` bir döngünün içinde çağrılamaz. Döngü bileşen üretir, her bileşen kendi hook'unu çağırır.

```tsx
<Fragment key={index}>
```
**Fragment** fazladan HTML elementi üretmeden kelime ile boşluğu birlikte döndürmeyi sağlar. Kelimeler sabit ve sırası hiç değişmediği için sıra numarası `key` olarak güvenlidir.

```tsx
<motion.span data-motion style={{ opacity }}>
```
Her kelime `data-motion` taşır. Hareket azaltılmışsa `globals.css`'teki kural bütün kelimeleri `opacity: 1` yapar; metin baştan tamamen görünür. Bileşen bunun için ayrı bir dal çizmez, çünkü sunucu ziyaretçinin tercihini bilemez ve farklı çizim hydration uyuşmazlığı yaratır (`Reveal.tsx.md`).

## Kullanılan kavramlar
- **Scroll-linked animation, MotionValue, Interpolation**
- **Rules of Hooks:** Hook'lar her render'da aynı sırayla, koşulsuz çağrılmalıdır.
- **Erişilebilirlik:** Metin her zaman DOM'da tamdır; ekran okuyucu saydamlıktan etkilenmez.

## Bağlantılı dosyalar
- `src/features/home/components/Statement.tsx`
- `e2e/reduced-motion.spec.ts`

## Dikkat
- Bölümün ekrandan daha uzun olması gerekir (`Statement.module.css`: `min-height: 120vh`), yoksa bütün kelimeleri aydınlatacak kadar kaydırma mesafesi kalmaz.
