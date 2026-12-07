# `src/components/layout/SiteHeader.module.css`

> **Özet:** Header'ın görünümü: sabit konum, kaydırınca 72→56px daralma, soldan sağa çizilen menü alt çizgisi, çizgilerden çarpıya dönüşen menü ikonu ve mobil menü yerleşimi.

## Kod üzerinden açıklama
**Daralma**
```css
.bar { height: var(--header-height); transition: height var(--duration-base) var(--ease-out); }
.compact .bar { height: var(--header-height-compact); }
```
`compact` sınıfı eklenince yükseklik 250ms içinde 56px'e iner. (`height` animasyonu sayfa düzenini etkiler ama header sabit konumlu ve küçük olduğu için maliyeti önemsizdir.)

**Soldan sağa çizilen alt çizgi**
```css
.navLink {
  background: linear-gradient(currentColor, currentColor) no-repeat left bottom / 0% 1px;
  transition: background-size var(--duration-base) var(--ease-out);
}
.navLink:hover { background-size: 100% 1px; }
```
Alt çizgi aslında 1px yüksekliğinde bir arka plan görselidir. Genişliği %0'dan %100'e büyür. `text-decoration` ile bu animasyon yapılamaz. Bu, Karar 006'daki mikro etkileşimdir.

**Hamburger → X ikonu**
```css
.menuOpen .menuIcon { transform: translateY(0) rotate(45deg); }
.menuOpen .menuIcon::before { transform: translateY(-6px) rotate(-90deg); }
```
İki çizgi (öğe + `::before` sözde öğesi) döndürülerek çarpı oluşturulur. Ek görsel dosyası gerekmez.

**Ekran genişliğine göre**
```css
@media (max-width: 900px) { .desktopNav, .contactLink { display: none; } .menuButton { display: grid; } }
```
900px altında masaüstü menü gizlenir, menü butonu görünür.

```css
:global(html[data-menu-open]) { overflow: hidden; }
```
CSS Modules normalde her sınıfı yerelleştirir. `:global(...)` ile bu dosyadan genel bir seçici yazılır: menü açıkken arka sayfa kaymaz.

## Kullanılan kavramlar
- **Responsive design / media queries**, **Pseudo-elements (`::before`)**, **CSS Modules `:global`**

## Bağlantılı dosyalar
- `SiteHeader.tsx`, `src/styles/tokens.css`
