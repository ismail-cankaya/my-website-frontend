# `src/styles/tokens.css`

> **Özet:** Tasarımın bütün sayısal kararları: ham renkler, yazı boyutları, boşluklar, köşe yuvarlaklıkları, animasyon süreleri. Hepsi CSS değişkeni olarak tek yerde tanımlıdır.

## Ne işe yarar?
Bileşenler hiçbir zaman `#2B5CE6` veya `24px` gibi sabit değer yazmaz; `var(--color-button)` veya `var(--space-5)` kullanır. Bir değer değişince tüm site birlikte güncellenir. Değerlerin kaynağı `my-website-docs/design/tokens.md` ve Karar 002'dir.

## Nasıl çalışır?
`:root` seçicisi sayfanın en üst öğesidir (`<html>`). Burada tanımlanan `--isim: değer` değişkenleri bütün alt öğelere miras kalır. Herhangi bir CSS dosyası `var(--isim)` ile okur.

## Kod üzerinden açıklama
**İki katmanlı token yapısı**
```css
--palette-cobalt-500: #2b5ce6;          /* katman 1: ham renk */
--color-button: var(--palette-cobalt-500); /* anlamsal isim */
```
- **Ham (primitive) token'lar** (`--palette-*`): paletteki rengin kendisi. Ne için kullanıldığını söylemez.
- **Anlamsal (semantic) token'lar** (`--color-*`): görevi söyler: zemin, metin, buton. Bileşenler yalnızca bunları kullanır.

Faydası: lacivert temada "metin" açık renk, kum temada koyu renktir. Bileşen yalnızca `var(--color-text)` yazar, hangi temada olduğunu bilmez. Temaya göre değişen anlamsal token'lar `themes.css`'tedir. Buton renkleri her temada aynı olduğu için burada durur.

**Akışkan yazı boyutu**
```css
--text-display: clamp(3rem, 6.1vw, 5.5rem);
```
`clamp(en küçük, tercih edilen, en büyük)`: başlık ekran genişliğinin %6.1'i kadardır ama 48px'ten küçük ve 88px'ten büyük olmaz. Mobilde 48px, geniş ekranda 88px olur ve aradaki her genişlikte yumuşak geçiş yapar. Ayrı ayrı `@media` kuralı yazmaya gerek kalmaz. Buna **fluid typography** denir.

**Hareket değerleri**
```css
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
```
Hareketin hız eğrisi: hızlı başlar, yumuşak durur. Karar 006'daki "pahalı his" büyük ölçüde bu eğriden gelir.

**Gölge (Phase 3a)**
```css
--shadow-lifted: 0 24px 48px -24px rgb(5 10 18 / 0.55);
```
Tek gölge, yalnızca üzerine gelince kalkan kartlar için. Negatif yayılma (`-24px`) gölgeyi kartın altında toplar, kenarlardan taşmaz; "parlama" (glow) etkisi oluşmaz. Lacivert zeminde görünsün diye neredeyse siyah bir lacivert ve %55 saydamlık kullanılır.

## Kullanılan kavramlar
- **Design tokens**, **Primitive vs. semantic tokens**
- **CSS custom properties (değişkenler)** ve **kalıtım (inheritance)**
- **Fluid typography** (`clamp`)

## Bağlantılı dosyalar
- `src/styles/themes.css`: anlamsal renkler
- `src/styles/fonts.ts`: `--font-instrument-sans` değişkenini üretir
- `my-website-docs/design/tokens.md`

## Dikkat
- Bileşenlerde `--palette-*` kullanılmaz; yalnızca `--color-*`. Yeni bir renk ihtiyacı doğarsa önce anlamsal bir token tanımlanır.
