# `src/features/contact/components/ContactDetails.tsx`

> **Özet:** Formun yanındaki iletişim bilgileri: e-posta, konum ve yanıt süresi.

## Kod üzerinden açıklama
```tsx
const location = isAppLocale(locale) ? siteConfig.location[locale] : siteConfig.location.tr;
```
E-posta ve konum **marka dosyasından** gelir; şirket kurulunca yalnızca `site.ts` değişir. Footer da aynı değerleri kullanır.

```tsx
<section aria-label={t("label")}>
  <dl className={styles.details}>
    <div><dt>{t("email")}</dt><dd><a href={`mailto:${siteConfig.email}`}>...</a></dd></div>
```
- `dl/dt/dd` (**description list**): "ad – değer" çiftleri için doğru HTML. Etiket `dl`'ye değil `section`'a verilir (`dl` üzerinde `aria-label` geçersizdir, Phase 3a dersi).
- `mailto:` bağlantısı ziyaretçinin e-posta programını açar.

## Phase 7d–7e: kişisel site
Bilgiler profilden gelir; doldurulmayan gösterilmez. Verilmemiş bir söz olan "iki iş günü" satırı kaldırıldı.

## Kullanılan kavramlar
- **Description list (`dl`)**, **Single source of truth (marka bilgisi)**, **`mailto:` bağlantısı**

## Bağlantılı dosyalar
- `ContactDetails.module.css`, `src/config/site.ts`, `src/components/layout/SiteFooter.tsx`
