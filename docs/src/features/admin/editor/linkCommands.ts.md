# `src/features/admin/editor/linkCommands.ts`

> **Özet:** Bağlantı komutları: imleçteki bağlantının adresi (`getLinkHref`), seçili metne bağlantı koymak (`applyLink`), bağlantıyı kaldırmak (`removeLink`).

## Kurallar
- Adres önce boşluklardan arındırılır, sonra sitedeki kuralla denetlenir (`isSafeHref`: `https://`, `http://`, `mailto:`, `/`; `//başka-site` değil). Uymuyorsa hiçbir şey değişmez ve `false` döner; form uyarı gösterir.
- Metin seçiliyse ya da imleç bir bağlantının içindeyse o metin bağlantı olur (`extendMarkRange("link")`: imleç bağlantının ortasındaysa bütün bağlantı).
- Hiçbir şey seçili değilse adresin kendisi bağlantılı metin olarak yazılır.
- Kaldırmak yalnızca işareti kaldırır; metin kalır.

## Kullanılan kavramlar
- **Mark** (metne eklenen işaret), **command chain**, **input validation**.

## Bağlantılı dosyalar
- `LinkForm.tsx`, `PostBodyEditor.tsx`, `src/features/posts/components/RichText.tsx` (`isSafeHref`), `linkCommands.test.ts`
