# `src/components/ui/Container.tsx`

> **Özet:** İçeriği ortalayan ve sayfa kenar boşluklarını uygulayan kutu. `width="narrow"` ile yazı sayfalarının okuma genişliğine (~720px) daralır.

## Ne işe yarar?
Her bölümün içeriği aynı genişlikte ve aynı kenar boşluğunda durur (12 kolonlu grid, en fazla 1280px). Bu kural her bölümde tekrar yazılmaz; bölümler `<Container>` kullanır.

## Kod üzerinden açıklama
```ts
type ContainerProps = ComponentProps<"div"> & {
  width?: "default" | "narrow";
};
```
Normal bir `div`'in bütün özellikleri + bizim `width` seçeneğimiz. `?` alanın isteğe bağlı olduğunu söyler; varsayılan `"default"`.

```ts
const classNames = [styles.container, width === "narrow" && styles.narrow, className];
return <div className={classNames.filter(Boolean).join(" ")} {...rest} />;
```
Dışarıdan gelen `className` da eklenir. Böylece kullanan bileşen kendi boşluğunu ekleyebilir (ör. `SiteFooter`'daki `styles.inner`).

## Kullanılan kavramlar
- **Layout primitive:** Yalnızca yerleşimden sorumlu küçük yapı taşı.
- **Composition:** Karmaşık ekranları küçük bileşenleri iç içe koyarak kurmak.

## Bağlantılı dosyalar
- `Container.module.css`, `Hero.tsx`, `SiteFooter.tsx`, `not-found.tsx`
