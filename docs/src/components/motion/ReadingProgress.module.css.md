# `src/components/motion/ReadingProgress.module.css`

> **Özet:** İlerleme çizgisinin konumu, kalınlığı ve büyüme yönü.

## Kod üzerinden açıklama
```css
.bar { position: fixed; inset: 0 0 auto; z-index: 60; height: 2px; transform: scaleX(0); transform-origin: left center; }
```
- `position: fixed` + `inset: 0 0 auto`: ekranın en üstüne, soldan sağa yapışır; sayfa kaysa da yerinde kalır.
- `z-index: 60`: site başlığının (50) üstünde.
- `transform-origin: left center`: ölçek soldan büyür; çizgi ortadan iki yana değil, soldan sağa dolar.
- `transform: scaleX(0)`: JavaScript yüklenmeden önce çizgi boştur.
- Renk `--color-text`: kum sayfada lacivert. Kobalt kullanılmaz; kobalt yalnızca buton ve bağlantılar içindir (Karar 002).

## Kullanılan kavramlar
- **Fixed positioning**, **Stacking context / z-index**, **`transform-origin`**

## Bağlantılı dosyalar
- `ReadingProgress.tsx`, `src/components/layout/SiteHeader.module.css` (z-index 50)
