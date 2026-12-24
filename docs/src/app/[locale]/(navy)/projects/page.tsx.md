# `src/app/[locale]/(navy)/projects/page.tsx`

> **Özet:** Proje listesi sayfası: `/tr/projeler` ve `/en/projects`. Lacivert temadadır (`(navy)` grubu).

## Ne işe yarar?
Klasör adı `projects`'tir (iç ad). Türkçe adres `/tr/projeler`, `routing.ts`'teki `pathnames` tablosu ve proxy sayesinde bu klasöre bağlanır.

## Kod üzerinden açıklama
```ts
export async function generateMetadata(): Promise<Metadata> {
  ...
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, () => "/projects"),
  };
}
```
- `title`: kök layout'taki şablonla `Projeler · İsmail Çankaya` olur.
- `description`: arama sonuçlarında başlığın altında görünen metin.
- `alternates`: canonical ve hreflang bağlantıları.

```tsx
export default function ProjectsPage() {
  return (<><ProjectsIntro /><ProjectList /></>);
}
```
Sayfa yalnızca iki bölümü dizer (**thin page**). Veriyi `ProjectList` kendisi ister.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Route groups `(navy)`**: Adrese girmeyen, yalnızca layout paylaştıran klasör.
- **Metadata API**, **Thin pages**

## Bağlantılı dosyalar
- `src/features/projects/components/ProjectsIntro.tsx`, `ProjectList.tsx`
- `src/lib/i18n/alternates.ts`, `src/lib/i18n/routing.ts`
