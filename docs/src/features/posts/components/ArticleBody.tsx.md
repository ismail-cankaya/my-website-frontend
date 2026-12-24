# `src/features/posts/components/ArticleBody.tsx`

> **Özet:** Yazı gövdesini (Tiptap JSON) kendi bileşenlerimizle çizer: paragraf, başlık, alıntı, kod bloğu, liste, not kutusu, görsel.

## Ne işe yarar?
Karar 1-A'nın uygulamasıdır. Gövde bir blok ağacıdır; her blok tipini bir React parçası çizer. HTML metni enjekte edilmez, bu yüzden XSS riski yoktur ve her bloğun görünümü tamamen bizim elimizdedir (ör. kod bloğu kum sayfada lacivert panel olur).

## Kod üzerinden açıklama
```tsx
function Block({ node }: { node: BlockNode }) {
  switch (node.type) {
    case "paragraph": return <p><RichText nodes={node.content} /></p>;
    case "heading": { const Heading = node.attrs.level === 2 ? "h2" : "h3"; ... }
    ...
  }
}
```
**Renderer pattern** (çizici): veri tipine göre bileşen seçen tek bir yer. `switch` bütün tipleri kapsar; `BlockNode`'a yeni bir tip eklenip burada unutulursa fonksiyon bazı durumlarda hiçbir şey döndürmez ve TypeScript bunu bildirir (**exhaustive switch**). Başlıklar `h2`/`h3`'tür, çünkü sayfanın `h1`'i yazı başlığıdır; sayfanın başlık sırası bozulmaz.

```tsx
<pre className={`panel-navy ${styles.codeBlock}`} data-language={node.attrs?.language}>
  <code>{(node.content ?? []).map((text) => text.text).join("")}</code>
</pre>
```
Kod bloğu `panel-navy` sınıfıyla renk token'larını lacivert temaya çevirir (`themes.css`); prototipteki "açık zeminde lacivert kod paneli". Kod yalnızca metin olarak yazılır; React metindeki `<` gibi karakterleri kendiliğinden güvenli hale getirir (escaping).

```tsx
<div role="note" className={styles.callout}>
```
Not kutusu için `role="note"`: ekran okuyuculara bu bölümün ana metne eklenmiş bir not olduğunu söyler.

```tsx
<figure className={styles.figure}>
  <ProductMock variant={node.attrs.visual} />
  <figcaption>{node.attrs.caption}</figcaption>
</figure>
```
`figure` + `figcaption`: görsel ile açıklamasını anlamsal olarak bağlar. Çizim `aria-hidden` olduğundan ekran okuyucu açıklamayı okur.

```tsx
<Container width="narrow" className={styles.body}>
```
Dar sütun (~720px): satır başına en fazla ~68 karakter, rahat okuma için (prototip kuralı).

## Phase 7b: yüklenen görseller
Gövdedeki `figure` yüklenen görseli açıklamasıyla gösterir, yoksa çizimi.

## Kullanılan kavramlar
- **Renderer pattern**, **Discriminated union + exhaustive switch**, **Semantic HTML (`figure`, `blockquote`, `role="note"`)**
- **Escaping (kaçış) ile XSS'ten korunma**

## Bağlantılı dosyalar
- `RichText.tsx`, `ArticleBody.module.css`, `ArticleBody.test.tsx`, `../types.ts`, `src/styles/themes.css`
