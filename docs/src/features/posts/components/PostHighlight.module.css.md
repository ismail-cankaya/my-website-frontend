# `src/features/posts/components/PostHighlight.module.css`

> **Özet:** Öne çıkan yazının iki sütunlu düzeni, üzerine gelince hareketleri ve dar ekranda tek sütun.

## Kod üzerinden açıklama
```css
.link { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); max-width: var(--content-width); margin-inline: auto; }
```
Metin biraz dar, görsel biraz geniş (5'e 6). İçerik sayfanın içerik genişliğini aşmaz ve ortalanır.

```css
.link:hover .visual { transform: scale(1.02); }
```
Üzerine gelince görsel çok hafif büyür, ok sağa kayar. Yalnızca `transform` canlanır.

```css
@media (max-width: 1024px) { .link { grid-template-columns: minmax(0, 1fr); } }
```
Tablet ve telefonda görsel metnin altına iner.

## Kullanılan kavramlar
- **CSS Grid `fr` oranları**, **Hover state**, **Responsive breakpoint**

## Bağlantılı dosyalar
- `PostHighlight.tsx`
