# `src/features/home/components/Statement.module.css`

> **Özet:** İfade bölümü ekrandan uzundur (120vh) ve metin büyük, orta kalın yazılır.

## Kod üzerinden açıklama
```css
.statement { min-height: 120vh; display: flex; align-items: center; }
```
Kelimelerin hepsinin sırayla aydınlanması için yeterli kaydırma mesafesi gerekir. Bölüm kısa olsaydı ziyaretçi bölümü geçip giderken metnin yarısı sönük kalırdı.

```css
.text { max-width: 22em; font-size: var(--text-h2); }
```
Satır uzunluğu `em` ile sınırlanır: yazı büyüdükçe sınır da büyür, satır başına kelime sayısı aynı kalır.

## Bağlantılı dosyalar
- `Statement.tsx`
