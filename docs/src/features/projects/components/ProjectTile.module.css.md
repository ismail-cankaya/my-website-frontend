# `src/features/projects/components/ProjectTile.module.css`

> **Özet:** Proje kutusunun görünümü: 3:4 oranında dikey bir çerçeve, altında küçük yazı. Fareyle üzerine gelince ekran biraz yükselir ve proje adı vurgu rengine döner.

## Kod üzerinden açıklama
```css
.visual { aspect-ratio: 3 / 4; overflow: hidden; }
```
**`aspect-ratio`** yüksekliği genişlikten hesaplar. `overflow: hidden` olmadan, içeriği çok olan bir ekran (gösterge paneli çizimi) çerçeveyi kendi boyuna uzatıyordu ve kutular farklı yükseklikte görünüyordu. Taşma kesilince her kutu aynı boyda olur.

```css
@media (hover: hover) { .tile:hover .visual { transform: translateY(-4px); } }
```
Üzerine gelme efekti yalnızca fare olan cihazlarda çalışır. Dokunmatik ekranlarda dokunduktan sonra "takılı kalan" hover görünümü engellenir.

Klavye odağı için ayrı bir stil yok. `globals.css`'teki ortak `:focus-visible` çizgisi kullanılır, böylece sitedeki bütün bağlantılarda aynı görünür.

## Kullanılan kavramlar
- **`aspect-ratio`**, **Interaction media query (`hover: hover`)**, **`prefers-reduced-motion`**

## Bağlantılı dosyalar
- `ProjectTile.tsx`
