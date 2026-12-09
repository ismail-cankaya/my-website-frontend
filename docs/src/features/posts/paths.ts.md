# `src/features/posts/paths.ts`

> **Özet:** Bir yazı türünün hangi sayfada gösterildiği: liste adresleri ve tek yazının adresi.

## Ne işe yarar?
Bağlantılar, yönlendirmeler ve hreflang etiketleri bir yazının adresini hep buradan alır; üçü asla birbirinden farklı adres üretmez (**single source of truth**).

## Kod üzerinden açıklama
```ts
export const POST_LIST_PATHNAMES = { blog: "/blog", news: "/news" } as const satisfies Record<PostType, string>;
```
- `as const`: değerler genel `string` değil, tam olarak `"/blog"` ve `"/news"` tipinde kalır. next-intl'in tipli `Link`'i yalnızca bilinen sayfa adlarını kabul ettiği için bu gereklidir.
- `satisfies Record<PostType, string>`: her yazı türü için bir adres olduğunu kontrol eder; yeni bir tür eklenip burası unutulursa TypeScript hata verir. `satisfies` tipi kontrol eder ama değerin dar tipini bozmaz.

```ts
export function getPostHref(type: PostType, slug: string) {
  switch (type) {
    case "blog": return { pathname: "/blog/[slug]", params: { slug } } as const;
    case "news": return { pathname: "/news/[slug]", params: { slug } } as const;
  }
}
```
Bir tablo yerine `switch`: TypeScript her dalın adresini ayrı ayrı kontrol edebilir. Görünen adres (`/haberler/...`) `routing.ts`'teki `pathnames` tablosundan gelir; burada yalnızca iç adlar kullanılır.

## Kullanılan kavramlar
- **Single source of truth**, **`as const`**, **`satisfies` operatörü**, **Exhaustive switch**

## Bağlantılı dosyalar
- `src/lib/i18n/routing.ts`, `components/PostRow.tsx`, `components/ArticlePage.tsx`, `articleRoute.ts`
