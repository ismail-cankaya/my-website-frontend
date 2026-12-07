# `src/features/home/components/Hero.module.css`

> **Özet:** Hero'nun yerleşimi: header'ın altındaki ekranı dikeyde dolduran alan ve öğeler arası boşluklar.

## Kod üzerinden açıklama
```css
.hero {
  display: flex;
  align-items: center;
  min-height: calc(100dvh - var(--header-height));
}
```
Hero, header'ın altında kalan ekran yüksekliğinin tamamını kaplar ve içeriği dikeyde ortalar. `min-height` kullanıldığı için içerik çok uzarsa (küçük ekran, büyük yazı) alan da uzar, taşma olmaz.

```css
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
```
Dar ekranda butonlar sığmazsa alt satıra geçer.

Boşluklar `--space-5`, `--space-6`, `--space-7` token'larından gelir: 24 / 32 / 48px (4px tabanlı boşluk ölçeği).

## Bağlantılı dosyalar
- `Hero.tsx`, `src/styles/tokens.css`
