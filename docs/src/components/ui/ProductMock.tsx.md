# `src/components/ui/ProductMock.tsx`

> **Özet:** Yalnızca CSS kutularıyla çizilmiş sade ürün ekranları: pano, liste, kutucuklar, terminal, grafik. Gerçek ekran görüntüleri gelene kadar görsel yer tutucusu.

## Ne işe yarar?
Stok fotoğraf ve yapay zekâ görseli kullanılmaz (tasarım kuralları). Gerçek ekran görüntüleri Phase 6'da admin panelinden yüklenecek. O zamana kadar her proje `visual` alanında bir çizim türü seçer.

| `variant` | Görünüm |
|---|---|
| `dashboard` | Kenar menü + başlık + üç kart + çubuk grafik |
| `list` | İki uzunlukta satırlar |
| `grid` | 2×2 kutucuk |
| `code` | Terminal çıktısı |
| `chart` | Başlık + çubuk grafik |

`size`: `default` (büyük görseller), `small` (kartlar, 140px), `fill` (sabit anlatımda kutuyu doldurur).

## Kod üzerinden açıklama
```tsx
function Body({ variant }: { variant: ProductMockVariant }) {
  switch (variant) {
    case "dashboard": ...
```
Her tür kendi `case`'inde. TypeScript, `switch` bütün türleri kapsamazsa fonksiyonun `undefined` döndürebileceğini fark eder; buna **exhaustive switch** denir.

```tsx
<span style={{ "--bar-height": `${height}%` } as CSSProperties} />
```
Çubuk yüksekliği bir **CSS custom property** olarak verilir, CSS `height: var(--bar-height)` ile okur. Renk ve şekil CSS'te kalır, yalnızca değişen sayı JavaScript'ten gelir. `as CSSProperties` gerekir, çünkü React'in stil tipi `--` ile başlayan adları tanımaz.

```tsx
<div className={...} aria-hidden="true">
```
Çizim tamamen süstür; ekran okuyucudan gizlenir. Anlamı çevresindeki metin taşır.

## Phase 7b: yüklenen görseller
Çizimler artık görsel yüklenmemiş içeriklerin yedeğidir. Projeler ve yazılar `ContentVisual` üzerinden çizer.

## Kullanılan kavramlar
- **Placeholder / skeleton graphics**
- **Exhaustive switch, CSS custom properties from JS**
- **Erişilebilirlik: decorative content**

## Bağlantılı dosyalar
- `ProductMock.module.css`
- `src/features/projects/types.ts` (`visual` alanı)
- `ProjectCard.tsx`, `Showcase.tsx`, `Story.tsx`, `ProjectVisual.tsx`, `ProjectStory.tsx`

## Dikkat
- Terminal satırlarındaki `✓` bir yazı karakteridir (emoji değil).
