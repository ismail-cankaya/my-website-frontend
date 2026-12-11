# `src/app/admin/(panel)/posts/[id]/page.tsx`

> **Özet:** `/admin/posts/<id>`: bir blog yazısının ya da haberin formu. Taslağı sunucuda okur, `PostEditor`'a verir; sekme başlığı yazının başlığıdır.

## Nasıl çalışır?
- `readPost = cache(getAdminPost)`: başlık (`generateMetadata`) ve form aynı istekte taslağı **bir kez** okur (`React.cache`).
- Yazı yoksa (`404`) ya da id bozuksa (`400`) → `notFound()`.
- Oturum bitmişse (`401`) → giriş sayfasına, girişten sonra bu adrese (`getLoginPath`).
- `key={post.version}`: sunucudan yeni bir sürüm gelince (ör. "Güncel hâli yükle") form o sürümle baştan kurulur.

Proje formunun sayfasıyla (`projects/[id]/page.tsx`) aynı düzendedir.

## Bağlantılı dosyalar
- `features/admin/serverApi.ts`, `features/admin/components/PostEditor.tsx`, `features/admin/adminGate.ts`
