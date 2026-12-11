# `src/features/admin/editor/extensions.ts`

> **Özet:** Yazı editörünün yapı taşları (`createPostExtensions`): Tiptap'in StarterKit'i, sitenin çizemediği parçalar çıkarılarak; yalnızca paragraf tutan alıntı ve liste maddesi; kendi uzantılarımız Not kutusu (`Callout`) ve Görsel (`Figure`).

## Ne işe yarar?
Sözleşme (Phase 6b, Karar 2): editör yalnızca sitenin çizebildiği (`features/posts/types.ts → PostBody`) ve API'nin kabul ettiği (`shared/richText.schema.ts`) belgeyi üretebilir. Tiptap'te belgenin şekli **şema** ile belirlenir: şemada yeri olmayan bir şey (yazılan, yapıştırılan, yüklenen) belgeye giremez. Bu yüzden kural burada, kaynağında konur; sonradan temizlemeye gerek kalmaz.

## StarterKit ayarları
| Ayar | Neden |
|---|---|
| `heading: { levels: [2, 3] }` | H1 sayfanın başlığı. Yapıştırılan `<h1>`, `<h4>` paragraf olur. |
| `blockquote: false`, `listItem: false` | Aşağıda yalnızca paragraf tutan sürümleriyle yeniden eklenir. |
| `hardBreak`, `horizontalRule`, `strike`, `underline: false` | Site bunları çizmez; API reddederdi. Kısayolları (Shift+Enter, Ctrl+U…) da kalkar. |
| `trailingNode: false` | Belgenin sonu liste ya da görselse ilk tıklamada boş bir paragraf ekler: içerik değişmeden "Kaydedilmemiş değişiklik" görünürdü. Son görselin arkasına ok tuşlarıyla (gap cursor) geçilir. |
| `link.openOnClick: false` | Editörde bağlantıya tıklamak imleci koyar, adresi açmaz. |
| `link.isAllowedUri` | Sitedeki kural (`isSafeHref`): yalnızca `https://`, `http://`, `mailto:`, `/`. Yapıştırılan `javascript:` bağlantıları düşer. |

```ts
Blockquote.extend({ content: "paragraph+" }),
ListItem.extend({ content: "paragraph+" }),
```
`extend` bir uzantının kopyasını bazı ayarlarını değiştirerek üretir. `content` ifadesi düğümün içine ne girebileceğini söyler (`paragraph+`: bir ya da daha çok paragraf). İç içe liste ve alıntı içinde başlık böylece imkânsızdır; site de çizmez.

## Kullanılan kavramlar
- **ProseMirror schema / content expression**, **Tiptap extension**, **allowlist** (izin verilenler listesi).

## Bağlantılı dosyalar
- `Callout.ts`, `Figure.ts`, `PostBodyEditor.tsx`, `../postBody.ts`, `extensions.test.ts`
- `src/features/posts/components/RichText.tsx` (`isSafeHref`)
