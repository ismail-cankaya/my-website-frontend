# `src/features/about/components/HowWeWork.tsx`

> **Özet:** Çalışma biçimimiz üç adımda (Keşfet, Geliştir, Sürdür), kum panelde sabitlenen anlatım olarak.

## Kod üzerinden açıklama
```tsx
const STEPS: { id: "discover" | "build" | "maintain"; visual: ProductMockVariant }[] = [ ... ];

const steps: StoryStep[] = STEPS.map((step) => ({
  id: step.id,
  eyebrow: t(`${step.id}.eyebrow`),
  ...
  visual: <ProductMock variant={step.visual} size="fill" />,
}));
```
Ana sayfadaki `Story` ile aynı kalıp: adımların sırası ve görselleri kodda, metinleri çeviride. `StickyStory` görseli sabit tutar, adımlar kaydıkça görseli değiştirir; telefonda sabitleme kapanır.

## Kullanılan kavramlar
- **Sticky scrolling**, **Data-driven rendering (`map`)**, **Reusable motion component**

## Bağlantılı dosyalar
- `HowWeWork.module.css`, `src/components/motion/StickyStory.tsx`, `src/features/home/components/Story.tsx`
