# `src/features/posts/types.ts`

> **Özet:** Blog ve haber yazılarının veri sözleşmesi: yazının kendisi, çevirileri ve Tiptap biçimindeki gövdesi.

## Ne işe yarar?
Site ile API arasındaki **sözleşmedir** (contract-first). API'nin herkese açık uçları tam bu şekli verir (backend: `src/modules/posts/posts.types.ts`); site Phase 7a'ya kadar aynı şekildeki sahte veriyle çalıştı. Blog ve haber **tek modeldir**; farkı `type: "blog" | "news"` alanı söyler (`architecture.md`: `Post.type`).

## Kod üzerinden açıklama

### Gövde: Tiptap JSON (Karar 1-A)
```ts
export type ParagraphNode = { type: "paragraph"; content?: TextNode[] };
export type HeadingNode = { type: "heading"; attrs: { level: 2 | 3 }; content: TextNode[] };
...
export type BlockNode = ParagraphNode | HeadingNode | BlockquoteNode | ...;
export type PostBody = { type: "doc"; content: BlockNode[] };
```
Yazı gövdesi HTML değil, bir **ağaçtır** (tree): belge bloklardan, bloklar metin parçalarından oluşur. Adlar (`paragraph`, `heading`, `codeBlock`, `bulletList`, `listItem`, `text`) Tiptap/ProseMirror'ın kendi adlarıdır; Phase 6'da editörün ürettiği JSON dönüştürülmeden saklanabilir.

Her düğüm ne olduğunu `type` alanında söyler. Bu yapıya **discriminated union** (ayırt edici alanlı birleşim tipi) denir: `node.type === "heading"` kontrolünden sonra TypeScript `node.attrs.level` alanının var olduğunu bilir.

```ts
export type TextMark = { type: "bold" } | { type: "italic" } | { type: "code" } | { type: "link"; attrs: { href: string } };
```
Metnin biçimi ("kalın", "bağlantı") metnin içine HTML olarak değil, **işaret** (mark) listesi olarak yazılır.

```ts
export type CalloutNode = { type: "callout"; content: ParagraphNode[] };
export type FigureNode = { type: "figure"; attrs: { visual: ProductMockVariant; caption: string } };
```
Not kutusu ve açıklamalı görsel Tiptap'ta hazır gelmez; panelde kendi eklentilerimiz (extension) olarak yazıldı (Phase 6b, `features/admin/editor/`). Görsel yükleme gelene kadar `figure` bir ürün çizimi gösterir.

### Yazı
```ts
export type PostTranslation = { slug; title; excerpt; author; tags };
export type PostSharedFields = { id; type; publishedAt; cover };
export type PostSummary = PostSharedFields & PostTranslation & { slugs };
export type LocalizedPost = PostSummary & { body: PostBody; readingMinutes: number };
```
- Dile bağlı her şey (slug dahil, Karar B) `PostTranslation` içindedir: **Translation Table Pattern**. `publishedAt` ISO tarih metnidir (`"2026-12-04"`).
- `PostSummary`: listelerde (kartlar, satırlar, "diğer yazılar") kullanılan, **gövdesiz** hali. API listelerde gövde göndermez (Phase 7a, Karar 5).
- `LocalizedPost`: yazının kendi sayfası. Gövde ve ondan hesaplanan okuma süresi yalnızca burada vardır; bir liste bileşenine yanlışlıkla gövde gerekirse derleme hata verir.
- `slugs`: her dilin adresi (dil değiştirme, hreflang).

## Phase 7b: yüklenen görseller
`image`, `imageAlt` eklendi; `figure` düğümü isteğe bağlı `image` ve `alt` taşır.

## Kullanılan kavramlar
- **Contract-first development**, **Discriminated union**, **Tree (ağaç) veri yapısı**
- **Translation Table Pattern**, **Intersection types**, **Utility types (`Record`)**

## Bağlantılı dosyalar
- `api.ts`, `readingTime.ts`, `bodyBuilders.ts`, `components/ArticleBody.tsx`, `components/RichText.tsx`
