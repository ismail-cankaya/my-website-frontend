# `src/features/about/components/AboutStatement.module.css`

> **Özet:** İfade bölümünün yüksekliği ve büyük metnin tipografisi.

## Kod üzerinden açıklama
```css
.statement { min-height: 110vh; display: flex; align-items: center; }
```
Bölüm ekrandan biraz uzundur: kelimelerin hepsinin aydınlanmasına yetecek kadar kaydırma mesafesi olur. Ana sayfadaki (120vh) metinden kısa olduğu için biraz daha az.

```css
.text { max-width: 22em; font-size: var(--text-h2); }
```
`em` ile satır uzunluğu yazı boyutuna bağlı kalır; büyük metin çok uzun satırlara yayılmaz.

## Kullanılan kavramlar
- **Viewport units (`vh`)**, **Flexbox ile dikey ortalama**

## Bağlantılı dosyalar
- `AboutStatement.tsx`
