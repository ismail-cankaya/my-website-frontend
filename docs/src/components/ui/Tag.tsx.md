# `src/components/ui/Tag.tsx`

> **Özet:** Küçük, yuvarlak bir etiket: projenin kategorisi, kullanılan teknolojiler. Phase 3b'de yazı türleri için de kullanılacak.

## Kod üzerinden açıklama
```tsx
export function Tag({ children }: TagProps) {
  return <span className={styles.tag}>{children}</span>;
}
```
Bilinçli olarak sade: yalnızca görünüm. Tıklanabilir bir etiket gerekirse ayrı bir bileşen yazılır; etiketin görünümü ile davranışı karışmaz.

## Kullanılan kavramlar
- **Presentational component:** Yalnızca görünüm sağlayan, durumu ve davranışı olmayan bileşen.

## Bağlantılı dosyalar
- `Tag.module.css`, `ProjectHeader.tsx`, `ProjectFacts.tsx`
