# `src/features/admin/editor/Callout.ts`

> **Özet:** "Not kutusu" düğümü: bir ya da daha çok paragraftan oluşan, sitede çerçeveli panel olarak çizilen blok (`CalloutNode`). `toggleCallout` komutu seçili paragrafları kutuya alır ya da kutudan çıkarır.

## Kod üzerinden açıklama
```ts
group: "block",
content: "paragraph+",
defining: true,
```
- `group: "block"`: belgenin gövdesinde bir blok olarak durabilir.
- `content: "paragraph+"`: içinde yalnızca paragraf (sitenin şekli).
- `defining: true`: kutunun içine yapıştırılan metin kutuyu bozmaz.

`parseHTML` / `renderHTML`: düğümün HTML karşılığı (`<div data-type="callout" role="note">`). Kopyala-yapıştır ve testler bu biçimi kullanır.

```ts
declare module "@tiptap/core" {
  interface Commands<ReturnType> { callout: { toggleCallout: () => ReturnType } }
}
```
**Module augmentation:** Tiptap'in komut tipine yeni komutumuz eklenir; `editor.commands.toggleCallout()` böylece tip denetiminden geçer.

## Kullanılan kavramlar
- **Custom node**, **module augmentation**, `toggleWrap` (sar / sargıyı kaldır).

## Bağlantılı dosyalar
- `extensions.ts`, `EditorToolbar.tsx`, `src/features/posts/components/ArticleBody.tsx` (sitede çizimi)
