# `src/features/admin/components/AdminShell.module.css`

> **Özet:** Panelin iki sütunlu düzeni: 232px'lik sabit menü + kalan genişlikte içerik.

## Kod üzerinden açıklama
```css
.shell {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
}
```
**CSS Grid** iki sütun: menü sabit, içerik kalan yeri alır. `minmax(0, 1fr)`: içerikteki uzun bir satır (ör. uzun başlık) sütunu taşırmasın; `1fr` tek başına en küçük içerik genişliğinin altına inmez.

```css
.sidebar {
  position: sticky;
  top: 0;
  height: 100dvh;
}
```
Sayfa kaydırılınca menü yerinde kalır (**sticky**).

```css
.account { margin-top: auto; }
```
Dikey flex düzeninde `margin-top: auto` hesabı menünün en altına iter.

Panel en dar 1024px'lik ekran (tablet yatay) için düşünüldü: 232px menüden sonra içerik için ~790px kalır.

## Phase 7c
`.badge`: okunmamış mesaj sayısı.

## Bağlantılı dosyalar
- `AdminShell.tsx`
