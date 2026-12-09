# `src/components/ui/Panel.tsx`

> **Özet:** Kendi renk tonu olan yuvarlak köşeli blok. Lacivert sayfanın içinde bir ton açık (`raised`) ya da kum renkli (`sand`) alanlar bununla yapılır.

## Ne işe yarar?
Karar 005: bir sayfanın zemini hiç değişmez; farklı tonlar yalnızca panel olarak gelir. Panel, `themes.css`'teki `.panel-raised` / `.panel-sand` / `.panel-navy` sınıfını ekler. Bu sınıflar renk token'larını (`--color-text`, `--color-card`...) yeniden tanımladığı için panelin içindeki her bileşen kendiliğinden yeni tona uyar: kum panelde yazılar lacivert, kartlar açık olur.

## Kod üzerinden açıklama
```ts
const TONE_CLASS: Record<PanelTone, string> = {
  raised: "panel-raised",
  sand: "panel-sand",
  navy: "panel-navy",
};
```
**Phase 3b:** `navy` tonu eklendi. Kum temalı makale sayfasında kapak, lacivert bir panel olarak gelir (`ArticleCover`). `.panel-navy` sınıfı `themes.css`'te zaten vardı (kod blokları da kullanır); yalnızca bileşene bağlandı.
Ton adı ile CSS sınıfı arasında bir **lookup table** (eşleme tablosu). `if/else` zincirine göre okunaklıdır ve `Record` sayesinde yeni bir ton eklenip sınıfı yazılmazsa TypeScript hata verir.

```tsx
export function Panel({ tone, className, ...rest }: PanelProps)
```
`...rest` ile `id`, `aria-label` gibi diğer bütün `div` özellikleri olduğu gibi aktarılır.

## Kullanılan kavramlar
- **Theming with CSS custom properties:** Değişkenleri yeniden tanımlayarak bir alt ağacın rengini değiştirmek (CSS cascade).
- **Lookup table, Rest props**

## Bağlantılı dosyalar
- `Panel.module.css`, `src/styles/themes.css`
- `src/components/motion/PanelGrow.tsx`: açılma hareketi
- `Showcase.tsx`, `Story.tsx`, `ProjectVisual.tsx`, `ProjectStory.tsx`

## Dikkat
- Panelin kendisi hareket etmez; hareket gerekiyorsa `PanelGrow` ile sarılır.
