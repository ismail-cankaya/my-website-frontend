# `src/features/posts/components/ArticleBody.module.css`

> **Özet:** Yazı gövdesinin tipografisi: okuma boyutu, bloklar arası boşluk, başlıklar, alıntı, listeler, satır içi kod, kod bloğu, not kutusu ve görsel açıklaması.

## Kod üzerinden açıklama
```css
.body { font-size: var(--text-article); line-height: 1.7; }
.body > * + * { margin-top: 1.25em; }
```
- `--text-article`: gövde metninden biraz büyük okuma boyutu (`tokens.md`).
- `> * + *` (**lobotomized owl** seçicisi): "kendinden önce kardeşi olan her doğrudan çocuk". İlk blok hariç her bloğun üstüne boşluk verir; tek tek margin yazmaya gerek kalmaz. `em` birimi boşluğu yazı boyutuna bağlar.

```css
.body h2 { margin-top: 2.2em; font-size: var(--text-h3); }
```
Ara başlık, yeni bir bölüm başladığını belli etmek için daha büyük bir boşlukla ayrılır. Gövdedeki `h2` görsel olarak `h3` boyutundadır; anlam (HTML seviyesi) ile görünüm ayrıdır.

```css
.body ul { padding-left: 1.2em; list-style: disc; }
```
`globals.css` menüler için liste işaretlerini kaldırır; yazıda madde işaretleri anlamın parçasıdır, geri getirilir.

```css
.body :not(pre) > code { ... background-color: var(--color-card-strong); }
```
Yalnızca cümle içindeki kod (`N+1`) arka planlı küçük kutu olur. Kod bloğunun içindeki `code` bu kuraldan etkilenmez (`:not(pre)`).

```css
.codeBlock { overflow-x: auto; ... }
```
Uzun kod satırları sayfayı taşırmaz; blok kendi içinde yatay kayar (mobilde taşma testi bunu korur).

## Kullanılan kavramlar
- **Lobotomized owl seçicisi**, **`em` ile oransal boşluk**, **`:not()` seçicisi**, **Design tokens**

## Bağlantılı dosyalar
- `ArticleBody.tsx`, `src/styles/tokens.css`
