# `src/features/posts/mock-data/index.ts`

> **Özet:** Bütün sahte yazıları tek listede birleştirir.

## Ne işe yarar?
`api.ts` yalnızca bu dosyayı okur; sahte verinin kaç dosyaya bölündüğünü bilmez. Klasörün **tek giriş noktasıdır** (barrel / index dosyası): `import { MOCK_POSTS } from "./mock-data"` yazmak yeterlidir, Node klasördeki `index.ts`'i kendiliğinden bulur.

## Kod üzerinden açıklama
```ts
export const MOCK_POSTS: Post[] = [...MOCK_BLOG_POSTS, ...MORE_MOCK_BLOG_POSTS, ...MOCK_NEWS_POSTS];
```
**Spread operatörü** ile üç dizi tek diziye açılır. Sıra önemli değildir; `api.ts` yazıları tarihe göre sıralar.

## Kullanılan kavramlar
- **Barrel file (index dosyası)**, **Spread operator**

## Bağlantılı dosyalar
- `../api.ts`, `blog-posts.ts`, `more-blog-posts.ts`, `news-posts.ts`
