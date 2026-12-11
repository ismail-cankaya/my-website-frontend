# `src/features/admin/components/LoginPanel.module.css`

> **Özet:** Giriş panelini ekranın tam ortasına koyar ve en çok 420px genişlikte tutar.

## Kod üzerinden açıklama
```css
.page {
  display: grid;
  min-height: 100dvh;
  place-items: center;
}
```
**CSS Grid** + `place-items: center`: tek çocuğu hem yatay hem dikey ortalamanın en kısa yolu. `100dvh` mobilde adres çubuğu açılıp kapanınca da doğru yüksekliktir.

```css
width: min(100%, 420px);
```
Dar ekranda tam genişlik, genişte 420px.

## Bağlantılı dosyalar
- `LoginPanel.tsx`
