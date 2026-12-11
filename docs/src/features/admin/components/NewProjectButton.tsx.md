# `src/features/admin/components/NewProjectButton.tsx`

> **Özet:** "Yeni proje" butonu: boş bir taslağı hemen oluşturur (`POST /api/v1/admin/projects`) ve formunu açar.

## Nasıl çalışır?
1. Tıklanınca buton "Oluşturuluyor…" olur ve devre dışı kalır.
2. `createProject(emptyProjectContent())`; API yeni taslağı listenin sonuna ekler.
3. Başarı → `router.push("/admin/projects/<id>")`. Hata → butonun yanında "Proje oluşturulamadı."

Neden hemen oluşturuluyor: form her zaman var olan bir taslağı düzenler (`PUT` + `version`); "henüz kaydedilmemiş yeni proje" diye ayrı bir durum olmaz, kod sadeleşir. Vazgeçilen taslak "Sil" ile kaldırılır.

## Bağlantılı dosyalar
- `../browserApi.ts`, `../projectDraft.ts`, `ProjectsOverview.tsx`

## Next.js sayfaları saklar (React Activity)
`cacheComponents` açıkken Next.js ziyaret edilen sayfaları kapatmaz, gizler (React **`<Activity>`**); geri dönünce bileşenlerin durumu (`useState`) olduğu gibi gelir. Bu yüzden buton, başarıda da (`finally`) yeniden kullanılır hâle gelir; listeye dönülünce "Oluşturuluyor…"da takılı kalmaz.
