# `src/features/projects/components/ProjectCard.module.css`

> **Özet:** Kartın görünümü ve mikro etkileşimleri: kenarlık, yuvarlak köşe, üzerine gelince 6px yükselme ve gölge, görselin %4 yakınlaşması, okun kayması.

## Kod üzerinden açıklama
```css
.card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lifted); }
```
Gölge yalnızca kart kalkınca görünür ve `tokens.css`'teki `--shadow-lifted` token'ından gelir (renk kuralı: renkler yalnızca token'lardan).

```css
.card { display: flex; flex-direction: column; height: 100%; }
.action { margin-top: auto; }
```
Aynı sıradaki kartlar eşit yükseklikte olur ve "İncele" bağlantısı hepsinde en altta hizalanır. `margin-top: auto` boş alanı kendinden önceye iter.

```css
.visual { overflow: hidden; }
.card:hover .mock { transform: scale(1.04); }
```
Görsel büyürken kutusunun dışına taşmaz.

## Kullanılan kavramlar
- **Micro-interactions (Karar 006)**, **Flexbox ile eşit yükseklik**

## Bağlantılı dosyalar
- `ProjectCard.tsx`, `src/styles/tokens.css`
