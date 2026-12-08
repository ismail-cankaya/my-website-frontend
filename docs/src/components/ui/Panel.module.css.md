# `src/components/ui/Panel.module.css`

> **Özet:** Panelin şekli: kenarlardan küçük boşluk, bölüm yüksekliğinde iç boşluk, 32px yuvarlak köşe.

## Kod üzerinden açıklama
```css
margin-inline: clamp(12px, 1.7vw, 24px);
```
Panel ekranın iki kenarından az bir boşlukla durur; dar ekranda 12px, geniş ekranda 24px. **clamp(min, tercih, max)** aradaki değeri ekran genişliğine göre seçer.

```css
padding: var(--space-section) var(--page-margin);
border-radius: var(--radius-panel);
```
İçerik, sayfadaki diğer içeriklerle aynı kenar hizasına (`--page-margin`) oturur.

Renkler burada değil, `themes.css`'teki tema sınıflarındadır.

## Bağlantılı dosyalar
- `Panel.tsx`, `src/styles/tokens.css`
