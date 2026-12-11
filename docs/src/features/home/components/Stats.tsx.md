# `src/features/home/components/Stats.tsx`

> **Özet:** Şirketin üç rakamı (yayındaki proje, teknik yazı, çalışma süresi). Rakamlar ekrana girince sayar.

## Kod üzerinden açıklama
```ts
const COMPANY_STATS = [
  { id: "projects", value: 12 },
  { id: "articles", value: 48 },
  { id: "uptime", value: 99.9, format: "percent", decimals: 1 },
] as const;
```
Değerler kodda, etiketler çeviri dosyasındadır: `t(stat.id)`. `as const` sayesinde `id` alanının tipi `"projects" | "articles" | "uptime"` olur; çeviri anahtarı yanlış yazılırsa TypeScript hata verir.

```tsx
<section className={styles.stats} aria-label={t("label")}>
```
Bölümün görünür başlığı yok; ekran okuyucu için adı ("Rakamlarla biz") `aria-label` ile verilir. Adlandırılmış bir `section` ekran okuyucuda bir **region** (bölge) olur ve doğrudan ona atlanabilir.

## Kullanılan kavramlar
- **Const assertion, Literal types**
- **ARIA landmark / region**

## Bağlantılı dosyalar
- `Stats.module.css`, `src/components/ui/StatList.tsx`, `src/components/motion/CountUp.tsx`
- `e2e/home.spec.ts`, `e2e/reduced-motion.spec.ts`

## Dikkat
- Rakamlar şimdilik sabit (sahte). API'den gelmeleri Phase 7c'ye bırakıldı (backend'de karşılığı yok).
