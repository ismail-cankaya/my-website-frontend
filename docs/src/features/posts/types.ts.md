# `src/features/posts/types.ts`

> **Özet:** Blog ve haber yazılarının veri sözleşmesi: yazının kendisi, çevirileri ve Tiptap biçimindeki gövdesi.

## Ne işe yarar?
Site ile API arasındaki **sözleşmedir** (contract-first). Sahte veri bugün, API Phase 7'de tam bu şekli verir. Blog ve haber **tek modeldir**; farkı `type: "blog" | "news"` alanı söyler (`architecture.md`: `Post.type`).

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
Not kutusu ve açıklamalı görsel Tiptap'ta hazır gelmez; Phase 6'da kendi eklentimiz (extension) olarak yazılacak. Görsel yükleme gelene kadar `figure` bir ürün çizimi gösterir.

### Yazı
```ts
export type Post = { id; type; publishedAt; cover; translations: Record<AppLocale, PostTranslation> };
```
Dile bağlı her şey (slug dahil, Karar B) `PostTranslation` içindedir: **Translation Table Pattern**. `publishedAt` ISO tarih metnidir (`"2026-12-04"`).

```ts
export type LocalizedPost = Omit<Post, "translations"> & PostTranslation & { slugs; readingMinutes };
```
Bileşenlerin aldığı şekil: tek dile indirilmiş yazı + her dilin slug'ı (dil değiştirme, hreflang) + gövdeden hesaplanan okuma süresi.

## Kullanılan kavramlar
- **Contract-first development**, **Discriminated union**, **Tree (ağaç) veri yapısı**
- **Translation Table Pattern**, **Utility types (`Omit`, `Record`)**

## Bağlantılı dosyalar
- `api.ts`, `readingTime.ts`, `mock-data/`, `components/ArticleBody.tsx`, `components/RichText.tsx`
