# `src/features/posts/readingTime.ts`

> **Özet:** Yazı gövdesindeki kelimeleri sayar ve "7 dk okuma" süresini hesaplar.

## Ne işe yarar?
Okuma süresi elle yazılmaz; gövdeden hesaplanır. Yazı değişince süre kendiliğinden doğru kalır. Bu, Karar 1'de Tiptap JSON'un seçilme nedenlerinden biridir: ağaçtaki metni toplamak HTML ayrıştırmaktan çok daha kolaydır.

## Kod üzerinden açıklama
```ts
function getNodeText(node: BodyNode): string {
  if (node.type === "text") return node.text;
  if (node.type === "figure") return node.attrs.caption;

  const children: readonly BodyNode[] = node.content ?? [];
  return children.map(getNodeText).join(" ");
}
```
**Özyineleme (recursion):** fonksiyon kendini çağırır. Liste → madde → paragraf → metin; ağaç ne kadar derin olursa olsun en alttaki metne kadar iner. Metin düğümü ve görsel "yapraktır" (leaf), aşağısı yoktur; özyineleme orada durur.

`children` değişkenine tip vermek gerekir: farklı düğümlerin `content` dizileri farklı tiplerdedir (`TextNode[]`, `ParagraphNode[]`...). Hepsi `BodyNode` olduğu için tek bir dizi tipine toplanabilir.

```ts
text.split(/\s+/).filter(Boolean).length
```
Metin boşluklardan bölünür; art arda boşluklardan çıkan boş parçalar `filter(Boolean)` ile atılır.

```ts
return Math.max(1, Math.ceil(countWords(body) / WORDS_PER_MINUTE));
```
Dakikada 200 kelime; yukarı yuvarlanır ve en az 1 dakika gösterilir ("0 dk okuma" anlamsız olurdu).

## Kullanılan kavramlar
- **Recursion (özyineleme)**, **Tree traversal (ağaç gezinme)**, **Pure function**

## Bağlantılı dosyalar
- `types.ts`, `api.ts` (`localize` içinde kullanır), `readingTime.test.ts`
