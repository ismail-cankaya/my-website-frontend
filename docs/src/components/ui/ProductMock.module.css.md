# `src/components/ui/ProductMock.module.css`

> **Özet:** Ürün çizimlerinin bütün parçaları: pencere çubuğu ve üç nokta, metin satırı yerine geçen çubuklar, kartlar, grafik, terminal; boyutlar ve mobil düzen.

## Kod üzerinden açıklama
```css
.body.dashboard { grid-template-columns: 200px 1fr; min-height: 520px; }
```
İki sınıflı seçici bilinçlidir: `.default .body` (iki sınıf) kuralını ezebilmesi için aynı **özgüllükte** (specificity) olmalı ve dosyada daha sonra gelmelidir. Tek sınıf (`.dashboard`) yazılsaydı pano 240px'e sıkışırdı.

```css
.small .body.dashboard { grid-template-columns: 30% 1fr; min-height: 0; }
```
Kartlardaki küçük pano 140px yüksekliğe sığsın diye her şey küçülür. Bu kural olmadan pano kartı uzatıyor ve ızgarayı bozuyordu.

```css
.small .body { flex: none; height: 140px; }
```
Gövde normalde `flex: 1` ile kalan alanı doldurur. `flex: 1` bir **flex-basis** (0) koyduğu için `height` yok sayılır ve gövde içeriği kadar uzar. Kartlardaki çizimlerin hepsi aynı yükseklikte olsun diye küçük boyutta esneme kapatılır (`flex: none`).

```css
.code { font-variant-ligatures: none; }
```
JetBrains Mono `--` karakterlerini uzun çizgiye birleştirir (**ligature**). Komut satırında `--env` gerçekten iki tire olduğu için birleştirme kapatılır.

```css
.title { background-color: var(--color-text); opacity: 0.85; }
```
Bütün renkler temanın anlamsal token'larından gelir; çizim lacivert panelde koyu, kum panelde açık görünür.

## Kullanılan kavramlar
- **CSS specificity (özgüllük)**, **CSS Grid / Flexbox**, **Ligatures**

## Bağlantılı dosyalar
- `ProductMock.tsx`

## Dikkat
- Telefonda pano kenar menüsü gizlenir ve tek sütuna iner.
