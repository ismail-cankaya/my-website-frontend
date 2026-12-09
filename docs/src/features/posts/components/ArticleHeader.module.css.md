# `src/features/posts/components/ArticleHeader.module.css`

> **Özet:** Makale başlığı bölümünün boşlukları, tarih satırı ve yazar avatarı.

## Kod üzerinden açıklama
```css
.header { padding-top: calc(var(--header-height) + var(--space-9)); }
```
Sabit (fixed) site başlığı sayfanın üstünü kapattığı için boşluk, başlık yüksekliği + 96px'tir.

```css
@media (max-width: 768px) {
  .header { padding-top: calc(var(--header-height) + var(--space-7)); }
}
```
Telefonda bu boşluk ekranın üçte birini dolduruyordu; prototipteki gibi kısaltıldı, başlık ilk ekranda görünür.

```css
.meta { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
```
Etiket, tarih ve okuma süresi yan yana; dar ekranda alt satıra kayabilir (`flex-wrap`).

```css
.avatar { display: grid; flex: none; place-items: center; border-radius: 50%; background-color: var(--color-text); color: var(--color-background); }
```
- `place-items: center`: baş harfler dairenin tam ortasında.
- `flex: none`: yazar adı uzunsa daire sıkışıp elips olmaz.
- Renkler ters çevrilir (metin rengi zemin olur); hangi temada olursa olsun okunur.

## Kullanılan kavramlar
- **`calc()`**, **Flexbox `flex-wrap`, `flex: none`**, **Grid `place-items`**, **Media query**

## Bağlantılı dosyalar
- `ArticleHeader.tsx`
