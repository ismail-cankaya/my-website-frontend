# `src/features/projects/components/ProjectCard.test.tsx`

> **Özet:** Proje kartının doğru adrese gittiğini, metinleri gösterdiğini, başlık seviyesinin değiştirilebildiğini ve süs çizimini ekran okuyucudan gizlediğini test eder.

## Nasıl çalışır?
```tsx
vi.mock("@/lib/i18n/navigation", () => ({
  Link: ({ href, ...rest }) => <a href={`/tr/projeler/${href.params.slug}`} {...rest} />,
}));
```
Gerçek `Link` Next.js'in yönlendiricisine ihtiyaç duyar; testte basit bir `<a>` ile değiştirilir. Sahte `Link` gerçeğinin yazacağı adresi üretir, böylece kartın **doğru parametreleri** verdiği test edilir.

```ts
const project: LocalizedProject = { ... };
```
Test kendi küçük verisini kurar (**test fixture**); sahte veri dosyası değişse de bu test etkilenmez.

## Ne test ediliyor?
1. Kartın tamamı tek bağlantı ve adres `/tr/projeler/gorev-takibi`.
2. Kategori, başlık (`h3`) ve özet görünür.
3. `headingLevel="h2"` ile başlık `h2` olur.
4. Çizim `aria-hidden="true"`.

## Kullanılan kavramlar
- **Mocking, Test fixture, Testing Library rol sorguları (`getByRole`)**

## Bağlantılı dosyalar
- `ProjectCard.tsx`
