# `src/features/projects/components/ProjectTile.tsx`

> **Özet:** Bir projenin dikey ekran çizimi ve altında "Ad · kategori" yazısı. Kutunun tamamı proje sayfasına giden bir bağlantıdır. Ana sayfadaki film şeridinde kullanılır.

## Ne işe yarar?
`ProjectCard`'ın küçük kardeşidir: özet ve "İncele" yazısı yoktur. Film şeridinde kutular akıp geçtiği için bir bakışta okunacak kadar bilgi yeter.

## Kod üzerinden açıklama
```tsx
<Link href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}>
```
next-intl'in `Link`'i adresi dile göre çevirir: Türkçede `/tr/projeler/gorev-takibi`, İngilizcede `/en/projects/task-tracker`.

```tsx
<ProductMock variant={project.visual} size="fill" />
```
Gerçek ekran görüntüleri gelene kadar (Phase 6–7) CSS ile çizilmiş ekranlar kullanılır. `fill`, çizimin çerçevenin yüksekliğini doldurmasını sağlar.

## Phase 7b: yüklenen görseller
Yüklenen görsel varsa çizimin yerine o gösterilir. Başlık altında yazdığı için `alt` boştur.

## Kullanılan kavramlar
- **Presentational component:** Veri alır, gösterir; durum (state) tutmaz.

## Bağlantılı dosyalar
- `ProjectTile.module.css`, `ProjectCard.tsx` (büyük kart)
- `src/features/home/components/Statement.tsx`
