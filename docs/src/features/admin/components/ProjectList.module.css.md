# `src/features/admin/components/ProjectList.module.css`

> **Özet:** Liste bir kart (`--color-card`) içinde; her satır dört sütunlu bir ızgara: taşıma butonları · başlık · rozet · son düzenleyen.

## Kod üzerinden açıklama
```css
grid-template-columns: auto minmax(0, 1fr) 190px 170px;
```
Başlık kalan genişliği alır; çok uzunsa `text-overflow: ellipsis` ile "…" ile kısalır (`minmax(0, 1fr)` buna izin verir). Rozet ve tarih sabit genişlikte durur, satırlar alt alta hizalı kalır.

```css
.row + .row { border-top: 1px solid var(--color-card-strong); }
```
**Adjacent sibling selector** (`+`): yalnızca bir satırdan sonra gelen satırlara üst çizgi; ilk satırda çizgi olmaz.

## Bağlantılı dosyalar
- `ProjectList.tsx`
