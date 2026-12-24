# `src/features/projects/components/ProjectList.tsx`

> **Özet:** Proje listesi sayfasının gövdesi: bütün projeler kart olarak, sırasıyla.

## Nasıl çalışır?
Dil alınır, `getProjects(locale)` ile projeler istenir ve `ProjectGrid`'e verilir. Kart başlıkları `h2`'dir, çünkü sayfada bunların üstünde yalnızca `h1` vardır.

## Phase 7d–7e: kişisel site
Proje yoksa kısa bir cümle gösterilir.

## Kullanılan kavramlar
- **Async Server Component**, **Facade**

## Bağlantılı dosyalar
- `ProjectList.module.css`, `ProjectGrid.tsx`, `../api.ts`
- `src/app/[locale]/(navy)/projects/page.tsx`
