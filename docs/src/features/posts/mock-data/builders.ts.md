# `src/features/posts/mock-data/builders.ts`

> **Özet:** Sahte yazıların Tiptap JSON gövdesini kısa ve okunur yazmak için küçük kurucu fonksiyonlar.

## Ne işe yarar?
Tiptap JSON'u elle yazmak çok uzundur: tek bir paragraf 5–6 satır tutar. Bu fonksiyonlarla aynı paragraf tek satır olur:
```ts
paragraph("Bu yaygın hataya ", inlineCode("N+1"), " sorgu problemi deniyor.")
```
Yalnızca sahte veri için vardır. Phase 7'de gövdeler API'den hazır gelir ve bu dosya silinir.

## Kod üzerinden açıklama
```ts
type Inline = string | TextNode;

function toTextNode(part: Inline): TextNode {
  return typeof part === "string" ? { type: "text", text: part } : part;
}
```
Düz metin de, işaretli metin (`bold(...)`, `link(...)`) de verilebilir; düz metin otomatik olarak metin düğümüne çevrilir.

```ts
export function link(text: string, href: string): TextNode {
  return { type: "text", text, marks: [{ type: "link", attrs: { href } }] };
}
```
Her fonksiyon tam olarak Tiptap'ın üreteceği şekli döndürür; tipler `types.ts`'ten gelir, yanlış şekil yazılamaz.

```ts
export function doc(...content: PostBody["content"]): PostBody
```
`...content` (**rest parameter**): istenen sayıda blok virgülle verilir.

## Kullanılan kavramlar
- **Builder / factory functions**, **Rest parameters**, **Indexed access type (`PostBody["content"]`)**

## Bağlantılı dosyalar
- `blog-posts.ts`, `more-blog-posts.ts`, `news-posts.ts`, `../types.ts`
- `../components/ArticleBody.test.tsx` (testte de kullanılır)
