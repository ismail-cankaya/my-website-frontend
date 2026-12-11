# `src/features/admin/components/LanguageTabs.module.css`

> **Özet:** Sekmeler alt çizgili bir satır; seçili sekmenin altında 2px koyu çizgi, ötekiler gri. Eksik alan noktası temanın hata rengiyle.

## Kod üzerinden açıklama
```css
.tab { margin-bottom: -1px; border-bottom: 2px solid transparent; }
```
Sekmenin alt çizgisi, satırın 1px'lik çizgisinin tam üstüne biner (`-1px`); seçili sekmenin çizgisi satır çizgisiyle birleşmiş görünür.

`[aria-selected="true"]` seçicisi: görünüm, erişilebilirlik özniteliğinden okunur; ayrı bir "active" sınıfına gerek kalmaz.

## Bağlantılı dosyalar
- `LanguageTabs.tsx`
