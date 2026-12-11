# `src/features/about/components/AboutStats.tsx`

> **Özet:** Hakkımızda sayfasındaki şirket rakamları: yayındaki proje, ortalama iş birliği süresi, yıllık sürüm sayısı.

## Kod üzerinden açıklama
```tsx
const ABOUT_STATS = [
  { id: "projects", value: 12 },
  { id: "years", value: 4 },
  { id: "releases", value: 340 },
] as const;
```
Yer tutucu değerler; API'den gelmeleri Phase 7c'ye bırakıldı. Değerler kodda, etiketler çeviri dosyasında.

```tsx
<section className={styles.stats} aria-label={t("label")}>
  <Container><StatList items={items} locale={locale} /></Container>
</section>
```
Ana sayfadaki `Stats` ile aynı yapı: `StatList` sayıları ekrana girince sayar, `section` + `aria-label` bölümü ekran okuyucuya bir **bölge** (region) olarak tanıtır. Sayı biçimi dile göredir (`1.200` / `1,200`).

## Kullanılan kavramlar
- **Reusable UI component**, **ARIA landmark (region)**

## Bağlantılı dosyalar
- `AboutStats.module.css`, `src/components/ui/StatList.tsx`, `src/features/home/components/Stats.tsx`
