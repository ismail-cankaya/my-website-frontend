# `src/features/admin/editor/toolbarState.ts`

> **Özet:** Araç çubuğunun durumu: imlecin bulunduğu yerde ne açık (kalın, liste, not kutusu…), paragraf biçimi ne, geri alınacak bir şey var mı (`readToolbarState`). Ayrıca paragraf biçimini değiştiren `applyBlockStyle`.

## Ne işe yarar?
Bileşen (`EditorToolbar`) durumu `useEditorState` ile okur; Tiptap bu fonksiyonu her değişiklikten sonra çağırır ve sonuç değiştiyse çubuğu yeniden çizer. Kural React'ten ayrı olduğu için gerçek bir editörle doğrudan test edilir.

| `BlockStyle` | Anlamı |
|---|---|
| `paragraph` | Paragraf |
| `heading2` | Ara başlık (H2) |
| `heading3` | Alt başlık (H3) |
| `codeBlock` | Kod bloğu |

## Kullanılan kavramlar
- **Selector** (durumdan türetilmiş değer), **command chain** (`editor.chain().focus()…run()`).

## Bağlantılı dosyalar
- `EditorToolbar.tsx`, `toolbarState.test.ts`
