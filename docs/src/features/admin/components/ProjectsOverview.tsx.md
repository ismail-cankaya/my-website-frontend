# `src/features/admin/components/ProjectsOverview.tsx`

> **Özet:** Proje listesi sayfasının görünümü: üstte "Projeler" başlığı ve "Yeni proje" butonu, altta liste ya da "Henüz proje yok." notu.

## Ne işe yarar?
Sayfa dosyası (`app/admin/(panel)/projects/page.tsx`) yalnızca veriyi çeker; düzen burada (**sayfalar incedir** kuralı). Server Component'tir; etkileşimli parçalar (`ProjectList`, `NewProjectButton`) kendi içlerinde Client Component.

## Bağlantılı dosyalar
- `ProjectList.tsx`, `NewProjectButton.tsx`, `ProjectsOverview.module.css`
