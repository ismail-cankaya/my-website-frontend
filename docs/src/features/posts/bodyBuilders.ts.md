# `src/features/posts/bodyBuilders.ts`

> **Özet:** Testlerdeki yazı gövdelerini (Tiptap JSON) kısa ve okunur yazmak için küçük kurucu fonksiyonlar.

## Ne işe yarar?
Tiptap JSON'u elle yazmak çok uzundur: tek bir paragraf 5–6 satır tutar. Bu fonksiyonlarla aynı paragraf tek satır olur:
```ts
paragraph("Bu yaygın hataya ", inlineCode("N+1"), " sorgu problemi deniyor.")
```
Yalnızca testler için vardır: site gövdeleri API'den hazır alır (Phase 7'ye kadar sahte veriyi de bunlar kuruyordu; aynı içerik artık backend'in örnek verisinde, `prisma/seed-data/builders.ts`).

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
- `types.ts`
- `components/ArticleBody.test.tsx`
