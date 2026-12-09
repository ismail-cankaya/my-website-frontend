# `src/features/posts/components/ArticleCover.module.css`

> **Özet:** Kapak panelinin en fazla genişliği ve iç boşluğu.

## Kod üzerinden açıklama
```css
.wrapper { max-width: 1200px; margin-inline: auto; }
```
Geniş ekranlarda kapak, yazı sütunundan geniş ama sayfa kenarlarına yapışmayan bir blok olur (prototip). Dar ekranlarda `Panel`'in kendi kenar boşluğu (12–24px) geçerlidir.

```css
.panel { padding: clamp(24px, 4vw, 56px); }
```
`clamp(en az, tercih, en çok)`: iç boşluk ekran genişliğiyle büyür ama 24px'in altına ve 56px'in üstüne çıkmaz.

## Kullanılan kavramlar
- **`clamp()` ile akışkan ölçü (fluid sizing)**, **`margin-inline: auto` ile ortalama**

## Bağlantılı dosyalar
- `ArticleCover.tsx`
