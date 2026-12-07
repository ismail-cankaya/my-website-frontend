# `src/components/ui/Container.module.css`

> **Özet:** Container'ın genişlik ve kenar boşluğu kuralları.

## Kod üzerinden açıklama
```css
.container {
  max-width: calc(var(--content-width) + 2 * var(--page-margin));
  margin-inline: auto;
  padding-inline: var(--page-margin);
}
```
- İçerik alanı en fazla 1280px'tir. Kenar boşlukları buna eklenir; `calc` ile toplam genişlik hesaplanır.
- `margin-inline: auto` kutuyu yatayda ortalar.
- `--page-margin` ekran genişliğine göre 20px (mobil) ile 80px (geniş ekran) arasında değişir (`clamp`, bkz. `tokens.css`).
- `margin-inline` / `padding-inline` **mantıksal özelliklerdir**: "sol-sağ" yerine "satır yönünde başı-sonu" anlamına gelir. Sağdan sola yazılan dillerde de doğru çalışır.

```css
.narrow { max-width: calc(720px + 2 * var(--page-margin)); }
```
Uzun metinlerde satır ~70 karakteri geçince okumak zorlaşır. Yazı sayfaları bu genişliği kullanır.

## Kullanılan kavramlar
- **CSS logical properties**, **Measure (satır uzunluğu)**

## Bağlantılı dosyalar
- `Container.tsx`, `src/styles/tokens.css`
