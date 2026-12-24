# `src/features/projects/components/ProjectResults.tsx`

> **Özet:** Projenin ölçülebilir sonuçları: "Sonuçlar" başlığı ve sayarak gelen rakamlar.

## Kod üzerinden açıklama
```ts
const items = project.metrics.map((metric, index) => ({ id: String(index), ...metric }));
```
`StatList` her öğe için bir `id` ister (React `key`'i için). Rakamların kendi kimliği olmadığından sıra numarası kullanılır; rakamlar sabittir ve yer değiştirmez.

```ts
const locale = useLocale();
```
Sayı biçimi için aktif dil (`%40` / `40%`).

## Phase 7d–7e: kişisel site
Ölçülmüş sonuç yoksa bölüm görünmez.

## Bağlantılı dosyalar
- `ProjectResults.module.css`, `src/components/ui/StatList.tsx`, `SectionHeading.tsx`
