# `src/features/projects/components/NextProject.tsx`

> **Özet:** Proje sayfasının en altında, sıradaki projeye giden büyük bağlantı. Ziyaretçi listeye dönmeden gezmeye devam eder.

## Kod üzerinden açıklama
```tsx
<nav className={styles.section} aria-label={t("label")}>
```
Bir gezinme bağlantısı olduğu için `nav` elementidir; adı "Sonraki proje". Ekran okuyucu kullanıcıları doğrudan buraya atlayabilir.

```tsx
<span className={`h1 ${styles.title}`}>
  {project.title}
  <span className={styles.arrow} aria-hidden="true">→</span>
</span>
```
Bağlantının içinde başlık **elementi** (`h2`) yerine `span` kullanılır: bu bir bölüm başlığı değil, bir bağlantı metnidir. Görünüm `h1` sınıfından gelir.

Son projeden sonra ilk proje gelir (`api.ts` → `getNextProject`).

## Kullanılan kavramlar
- **Navigation landmark**, **Heading semantics vs. visual style**

## Bağlantılı dosyalar
- `NextProject.module.css`, `../api.ts`, `e2e/projects.spec.ts`
