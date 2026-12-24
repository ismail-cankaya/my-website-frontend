# `src/components/motion/StickyStory.module.css`

> **Özet:** Sabitlenen anlatımın yerleşimi ve geçişleri: iki sütun, sabit görsel, üst üste binen ekranlar, aktif olmayan adımların soluklaşması, mobilde tek sütun.

## Kod üzerinden açıklama
```css
.visual { position: sticky; top: 15vh; height: 70vh; }
```
Görsel sütunu, kendi kutusu (`.story`) ekranda olduğu sürece ekranın üstünden %15 aşağıda sabit kalır. Kutu biterken görsel de onunla birlikte yukarı gider.

```css
.screen { position: absolute; inset: 0; opacity: 0; transform: scale(0.96) translateY(16px); }
.screen[data-active] { opacity: 1; transform: none; }
```
Bütün ekranlar aynı yerde üst üste durur, yalnızca aktif olan görünür. Değişirken hafifçe büyüyüp yukarı oturur.

```css
.story[data-enhanced] .step:not([data-active]) { opacity: 0.25; }
```
Soluklaşma yalnızca JavaScript çalışıyorsa (`data-enhanced`) uygulanır.

```css
@media (max-width: 768px) { .visual { position: relative; ... } }
```
Telefonda sabitleme kapanır, görsel adımların üstünde durur ve adımlar soluklaşmaz.

## Phase 8: SEO ve erişilebilirlik
Etkin olmayan adımlar soluklaştırılmaz, soluk metin rengini alır; kontrast yeterli kalır.

## Kullanılan kavramlar
- **position: sticky / absolute, CSS Grid, attribute selectors, media queries**

## Bağlantılı dosyalar
- `StickyStory.tsx`

## Dikkat
- Adımların `min-height: 80vh` olması gerekir; daha kısa olursa iki adım aynı anda ortadan geçer ve görsel çok hızlı değişir.
