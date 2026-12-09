# `src/features/about/components/AboutIntro.tsx`

> **Özet:** Hakkımızda sayfasının ilk ekranı: etiket, iki satırlık büyük başlık ve kısa tanıtım.

## Kod üzerinden açıklama
```tsx
const titleLines = [t("titleLines.first"), t("titleLines.second")];
<LineReveal lines={titleLines} className={`display ${styles.title}`} />
```
Başlık iki satır olarak çeviri dosyasından gelir; satırların nerede kırılacağı tasarım kararıdır, bu yüzden her dilde ayrı yazılır. Açılış hareketi bütün tanıtım sayfalarıyla aynıdır (yalnızca CSS).

## Kullanılan kavramlar
- **Server Component (sunucuda çevrilen metin)**, **CSS-only animation**

## Bağlantılı dosyalar
- `AboutIntro.module.css`, `src/messages/*.json` (`about`)
