# `src/features/posts/components/RichText.tsx`

> **Özet:** Bir paragrafın veya başlığın satır içi metnini çizer: kalın, italik, kod ve bağlantı işaretleriyle. Güvensiz bağlantıları düz metne çevirir.

## Ne işe yarar?
Tiptap JSON'unda metin parçaları "işaret" (mark) listesi taşır: `{ text: "mikroservislere geçelim", marks: [{ type: "link", ... }] }`. Bu bileşen her işareti doğru HTML elementine çevirir. HTML metni sayfaya **hiçbir zaman** doğrudan basılmaz (`dangerouslySetInnerHTML` yok); bu yüzden yazının içine yazılmış bir `<script>` çalışamaz.

## Kod üzerinden açıklama
```ts
const SAFE_LINK_PREFIXES = ["https://", "http://", "mailto:", "/"];
const OTHER_SITE_PREFIXES = ["//", "/\\"];

export function isSafeHref(href: string): boolean {
  const hasSafePrefix = SAFE_LINK_PREFIXES.some((prefix) => href.startsWith(prefix));
  const pointsToOtherSite = OTHER_SITE_PREFIXES.some((prefix) => href.startsWith(prefix));

  return hasSafePrefix && !pointsToOtherSite;
}
```
Bağlantılar bir **izin listesi** (allowlist) ile kontrol edilir. `javascript:alert(1)` gibi bir adres tıklandığında kod çalıştırır; bu bir **XSS** (siteler arası betik) açığıdır. Yazılar admin panelinde yazılacak (Phase 6); bir hesap ele geçirilse bile bağlantı kod çalıştıramamalı. "Yasaklıları say" yerine "izinlileri say" yaklaşımı daha güvenlidir; unutulan bir tehlikeli biçim kendiliğinden reddedilir.

İzin listesindeki `/` (site içi adres) için iki istisna vardır (`OTHER_SITE_PREFIXES`):
- `//evil.example`: `/` ile başlar ama başka bir siteye gider (**protocol-relative URL**).
- `/\evil.example`: Tarayıcılar `http`/`https` adreslerinde ters eğik çizgiyi (`\`) düz eğik çizgi gibi okur; bu adres de `//evil.example` olur. Saldırganların bilinen bir hilesi (**open redirect** atlatması). 2026-12-09 denetiminde bulundu ve testle kapatıldı.

```tsx
function applyMark(children: ReactNode, mark: TextMark): ReactNode {
  switch (mark.type) {
    case "bold": return <strong>{children}</strong>;
    ...
    case "link": return isSafeHref(mark.attrs.href) ? <a href={mark.attrs.href}>{children}</a> : children;
  }
}
```
Her işaret bir sarmalayıcıdır. Güvensiz bağlantı sarılmaz; metin yine görünür.

```tsx
(node.marks ?? []).reduce<ReactNode>(applyMark, node.text)
```
**reduce:** metin önce ilk işaretle sarılır, sonuç ikinci işaretle sarılır... "kalın bir bağlantı" → `<a><strong>metin</strong></a>`. İşaret yoksa metin olduğu gibi kalır.

```tsx
<Fragment key={index}>...</Fragment>
```
Metin parçaları fazladan element olmadan yan yana dizilir. Parçaların sırası değişmediği için sıra numarası `key` olarak güvenlidir.

## Kullanılan kavramlar
- **XSS (Cross-Site Scripting) ve allowlist**, **Renderer pattern**, **`Array.reduce`**, **React Fragment**

## Bağlantılı dosyalar
- `ArticleBody.tsx`, `ArticleBody.test.tsx`, `../types.ts`
