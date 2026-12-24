# `src/features/admin/postBody.ts`

> **Özet:** Tiptap editörünün belgesini (`editor.getJSON()`) sitenin çizdiği ve API'nin sakladığı şekle (`PostBody`) çevirir; boş bir editörün belgesini (`emptyPostBody`) verir.

## Ne işe yarar?
Tiptap, sitenin kullanmadığı alanlar ekler: bağlantıda `target`, `rel`, `class`; numaralı listede `start`, `type`; kod bloğunda `language: null`. API bunları kaydederken atar (backend `shared/richText.schema.ts`: Zod tanımadığı anahtarları düşürür). Form bunları tutsaydı, kayıttan sonra formdaki içerik ile API'nin döndürdüğü içerik farklı görünür ve "Kaydedilmemiş değişiklik" hiç kapanmazdı. Bu dosya API'nin yaptığını tarayıcıda önceden yapar (Phase 6b, Karar 2).

## Kurallar (API ile birebir)
| Düğüm | Sonuç |
|---|---|
| `paragraph`, `codeBlock` | İçeriği yoksa `content` anahtarı **hiç yazılmaz**. |
| `heading`, `blockquote`, `callout`, listeler, `listItem` | İçeriği yoksa `content: []`. |
| `codeBlock` | `attrs` yalnızca bir dil seçilmişse: `{ language: "ts" }`. |
| `text` | `marks` yalnızca varsa; işaretlerden yalnızca kalın, italik, kod, bağlantı (`href`) kalır. |
| `figure` | `visual` bilinen bir çizim değilse `dashboard`; `caption` metin. |
| tanınmayan düğüm | atılır. |

Editör zaten yalnızca bu düğümleri üretir (`editor/extensions.ts`); kurallar, bir şey kaçarsa sitenin bozulmamasını da sağlar.

## Kod üzerinden açıklama
```ts
function toBlock(node: JSONContent): BlockNode | null {
  switch (node.type) { … default: return null; }
}
```
Her blok türü kendi küçük dönüştürücüsünden geçer. `null` dönenler `filter` ile atılır.

```ts
return node.content ? { type: "paragraph", content: toTextNodes(node.content) } : { type: "paragraph" };
```
Olmayan alan `undefined` değeriyle **yazılmaz**, hiç yazılmaz: içerik karşılaştırması (`isSameContent`) anahtar sayısına da bakar.

`readString(attrs, name)`: Tiptap'in `attrs` alanı her şeyi tutabilir; değer önce `unknown` olarak okunur, metinse kullanılır. `any` kullanılmaz.

## Phase 7b: yüklenen görseller
`toFigure`: `image` ve `alt` yalnızca yüklenen görsel varsa yazılır; API de öyle saklar.

## Kullanılan kavramlar
- **Normalization** (normalleştirme), **anti-corruption layer** (dış kütüphanenin şeklini kendi sözleşmemize çeviren katman), **discriminated union**, **pure function**.

## Bağlantılı dosyalar
- `src/features/posts/types.ts` (`PostBody`), `editor/PostBodyEditor.tsx`, `postDraft.ts`, `postBody.test.ts`
- Backend: `src/shared/richText.schema.ts`
