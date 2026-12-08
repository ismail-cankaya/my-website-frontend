# `src/features/projects/components/ProjectFacts.tsx`

> **Özet:** Projenin künyesi: yıl, platform, rolümüz ve teknolojiler.

## Kod üzerinden açıklama
```tsx
<dl className={styles.facts}>
  <div>
    <dt className="caption muted">{t("year")}</dt>
    <dd>{project.year}</dd>
  </div>
```
**Description list:** "etiket – değer" çiftleri için HTML'in kendi elementi. Her çift bir `div` ile gruplanır; böylece ızgarada bir hücre olurlar.

```tsx
{project.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}
```
Teknoloji adları çevrilmez (her dilde "PostgreSQL"), bu yüzden `Project`'in ortak alanındadır ve `key` olarak doğrudan adları kullanılır.

## Kullanılan kavramlar
- **Semantic HTML (`dl`/`dt`/`dd`)**

## Bağlantılı dosyalar
- `ProjectFacts.module.css`, `ProjectHeader.tsx`, `src/components/ui/Tag.tsx`
