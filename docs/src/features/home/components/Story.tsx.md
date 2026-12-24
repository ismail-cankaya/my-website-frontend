# `src/features/home/components/Story.tsx`

> **Özet:** "Planla → İzle → Yayınla" adımlarını kum renkli bir panelde, sabit görsel ve akan metinle anlatır.

## Kod üzerinden açıklama
```ts
const STEPS: { id: "plan" | "track" | "ship"; visual: ProductMockVariant }[] = [
  { id: "plan", visual: "list" },
  { id: "track", visual: "grid" },
  { id: "ship", visual: "code" },
];
```
Adımların sırası ve görseli kodda, metinleri çeviri dosyasındadır (`home.story.plan.title`...). Bu yapıya **data-driven rendering** denir: yeni bir adım eklemek tek satırlık iş.

```ts
eyebrow: t(`${step.id}.eyebrow`),
```
Çeviri anahtarı **template literal** ile oluşturulur. `id`'nin tipi kesin olduğu için next-intl anahtarın var olduğunu derlemede doğrular.

```tsx
visual: <ProductMock variant={step.visual} size="fill" />,
```
Görsel sunucuda hazırlanıp istemci bileşeni `StickyStory`'ye **ReactNode** olarak geçirilir. Çizimin kodu tarayıcıya JavaScript olarak gitmez.

## Phase 7d–7e: kişisel site
Adımlar artık hayali bir ürünü değil, nasıl çalıştığımı anlatır.

## Kullanılan kavramlar
- **Data-driven rendering, Template literals**
- **Server Component → Client Component'e children/ReactNode geçirmek**

## Bağlantılı dosyalar
- `Story.module.css`, `src/components/motion/StickyStory.tsx`, `src/components/ui/Panel.tsx`
