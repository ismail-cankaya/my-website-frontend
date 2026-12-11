# `src/app/admin/(panel)/projects/[id]/page.tsx`

> **Özet:** `/admin/projects/<id>`: bir projenin formu. Taslağı API'den okur; proje yoksa 404, oturum bitmişse giriş sayfasına (dönüş adresiyle) gönderir.

## Nasıl çalışır? (adım adım)
1. `readProject(id)` → `GET /api/v1/admin/projects/<id>` (admin'in çereziyle).
2. `null` (yok ya da geçersiz id) → `notFound()`.
3. `ApiError` 401 → `redirect("/admin/login?next=/admin/projects/<id>")`; girişten sonra admin bu sayfaya döner.
4. Aksi → `<ProjectEditor key={project.version} project={project} now={…} />`; `now` sunucunun saati ("2 saat önce" sunucu ve tarayıcıda aynı çıksın).
5. Sekme başlığı projenin başlığıdır (`generateMetadata`).

## Kod üzerinden açıklama
```ts
const readProject = cache(getAdminProject);
```
React'in **`cache`**'i: aynı istekte aynı id ile ikinci çağrı API'ye gitmez, ilk sonucu kullanır. Başlık (`generateMetadata`) ve form aynı taslağı tek okumayla alır.

```tsx
<ProjectEditor key={project.version} project={project} />
```
`key` değişince React bileşeni baştan kurar: sunucudan daha yeni bir sürüm gelirse (ör. çakışmada "Güncel hâli yükle") form o sürümle başlar.

## Kullanılan kavramlar
- **Dynamic route** (`[id]`), **request memoization** (`cache`), **Suspense**.

## Bağlantılı dosyalar
- `features/admin/serverApi.ts`, `features/admin/components/ProjectEditor.tsx`, `features/admin/adminGate.ts`
