# `src/features/posts/components/ArticleTags.tsx`

> **Özet:** Yazının konuları (etiketler), son paragrafın altında.

## Kod üzerinden açıklama
```tsx
if (tags.length === 0) return null;
```
Etiketi olmayan yazıda boş bir çizgi ve boş liste çizilmez (**early return**).

```tsx
<ul className={styles.tags} aria-label={t("tagsLabel")}>
  {tags.map((tag) => <li key={tag}><Tag>{tag}</Tag></li>)}
</ul>
```
Etiketler bir **listedir**; ekran okuyucu "Etiketler, 3 öğe" diye duyurur. Etiket adı aynı yazıda tekrar etmediği için `key` olarak kullanılabilir. Etiketler şimdilik bağlantı değil; etikete göre filtreleme kapsam dışı (plan).

## Phase 7g: arama, etiketler, RSS
Blog etiketi, o etiketli yazıların listesine götürür.

## Kullanılan kavramlar
- **Early return**, **Accessible name (`aria-label`)**, **Semantic list**

## Bağlantılı dosyalar
- `ArticleTags.module.css`, `src/components/ui/Tag.tsx`
