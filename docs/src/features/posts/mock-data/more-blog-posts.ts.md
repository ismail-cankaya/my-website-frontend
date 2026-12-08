# `src/features/posts/mock-data/more-blog-posts.ts`

> **Özet:** İki kısa sahte blog yazısı (TR + EN): tasarım token'ları ve test stratejisi.

## Ne işe yarar?
Blog listesinin dolu görünmesi ve sıralamanın denenebilmesi için. `blog-posts.ts` 250 satır sınırını aşmasın diye ayrı dosyadadır.

## Kod üzerinden açıklama
```ts
codeBlock(TOKENS_CODE, "css"),
```
Kod bloğunun dili ikinci parametredir; `ArticleBody` bunu `data-language` niteliğine yazar (ileride sözdizimi renklendirme için kullanılabilir).

```ts
export const MORE_MOCK_BLOG_POSTS: Post[] = [designTokens, testingStrategy];
```
Dosya yalnızca listeyi dışarı açar; `index.ts` bütün listeleri birleştirir.

## Kullanılan kavramlar
- **Mock data**, **Modül sınırı (yalnızca gerekeni export etmek)**

## Bağlantılı dosyalar
- `builders.ts`, `index.ts`
