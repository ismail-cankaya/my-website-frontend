# `src/features/admin/editor/extensions.test.ts`

> **Özet:** Editörün şeması gerçek bir Tiptap editörüyle (jsdom) sınanır: yapıştırılan ya da yüklenen HTML'den neyin kaldığı ve komutların ne ürettiği. Her sonuç sitenin `PostBody` şekline uymalıdır.

| Test | Beklenen |
|---|---|
| `h1`–`h4` | H2, H3 kalır; H1, H4 paragraf |
| `<br>`, `<hr>`, `<s>`, `<img>` | atılır, metin kalır |
| `javascript:` ve `https://` bağlantı | ilki düz metin; ikincisi yalnız `href` ile |
| alıntı, iç içe liste | alıntıda paragraf; iç içe liste ikinci bir listeye ayrılır |
| Not kutusu ve görsel HTML'i | geri okunur (`callout`, `figure`) |
| `toggleCallout` iki kez | paragraf kutuya girer, sonra çıkar |
| listedeyken `insertFigure` | görsel listenin altına eklenir, liste bölünmez |
| yalnızca imleç hareketi | gövde değişmez (`trailingNode` kapalı) |

## Bağlantılı dosyalar
- `extensions.ts`, `testEditor.ts`
