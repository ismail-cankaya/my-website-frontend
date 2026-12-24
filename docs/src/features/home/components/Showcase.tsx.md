# `src/features/home/components/Showcase.tsx`

> **Özet:** Öne çıkan ilk projeyi büyük bir panelde gösterir. Panel açılarak gelir, içindeki ürün ekranı kaydırdıkça büyür.

## Nasıl çalışır? (adım adım)
1. `getFeaturedProjects(locale, 1)` ile öne çıkan ilk proje alınır.
2. Proje yoksa bölüm hiç çizilmez (`return null`).
3. Başlık bloğu: "Öne çıkan ürün · Görev Takibi", projenin ana cümlesi (`headline`) ve "Projeyi incele →" bağlantısı.
4. Altında projenin çizimi `ScaleOnScroll` içinde büyür.

## Kod üzerinden açıklama
```ts
const [project] = await getFeaturedProjects(locale, 1);
```
**Array destructuring:** dizinin ilk elemanı doğrudan bir değişkene alınır.

```ts
const projectHref = { pathname: "/projects/[slug]", params: { slug: project.slug } } as const;
```
Dinamik sayfaya bağlantı **nesne** olarak verilir: iç ad + parametre. `Link` bunu dile göre `/tr/projeler/gorev-takibi` ya da `/en/projects/task-tracker` yapar.

```tsx
<PanelGrow><Panel tone="raised">...</Panel></PanelGrow>
```
Hareket (PanelGrow) ve görünüm (Panel) iç içe: **Composition**.

## Phase 7b: yüklenen görseller
Öne çıkan projenin yüklenen görseli, yoksa çizimi.

## Kullanılan kavramlar
- **Async Server Component:** Veriyi sunucuda bekleyip hazır HTML üreten bileşen.
- **Guard clause:** Beklenmeyen durumda (`!project`) erken çıkış.
- **Facade:** Veri `features/projects/api.ts`'ten istenir.

## Bağlantılı dosyalar
- `Showcase.module.css`, `src/features/projects/api.ts`
- `src/components/motion/PanelGrow.tsx`, `ScaleOnScroll.tsx`, `src/components/ui/Panel.tsx`, `ProductMock.tsx`
