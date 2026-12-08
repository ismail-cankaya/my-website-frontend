# `src/features/projects/components/ProjectGrid.tsx`

> **Özet:** Proje kartlarını ızgarada dizer (masaüstü 3, tablet 2, telefon 1 sütun). Kartlar ekrana girerken 80ms arayla belirir.

## Kod üzerinden açıklama
```tsx
<ul className={styles.grid} aria-label={label}>
  {projects.map((project, index) => (
    <li key={project.id}>
      <Reveal index={index}>...</Reveal>
```
Kartlar bir **liste** (`ul`/`li`) olarak işaretlenir. Ekran okuyucu "Projeler, 3 öğeli liste" der; kullanıcı kaç proje olduğunu baştan bilir. Listenin adı `aria-label` ile verilir.

`key={project.id}`: React'in listedeki öğeleri tanıması için kalıcı ve benzersiz anahtar. Sıra numarası yerine `id` kullanılır, çünkü proje sırası değişebilir.

## Kullanılan kavramlar
- **Semantic list, `key` prop, Stagger**

## Bağlantılı dosyalar
- `ProjectGrid.module.css`, `ProjectCard.tsx`, `src/components/motion/Reveal.tsx`
- `FeaturedProjects.tsx`, `ProjectList.tsx`
