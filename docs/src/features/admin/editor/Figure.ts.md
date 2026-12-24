# `src/features/admin/editor/Figure.ts`

> **Özet:** "Görsel" düğümü: alt yazılı bir resim (`FigureNode`). Görsel yükleme gelene kadar (Phase 7b) resim hazır çizimlerden biridir. Editörde React ile çizilir (`FigureView`); `insertFigure` komutu imlecin bulunduğu bloğun altına ekler.

## Kod üzerinden açıklama
```ts
atom: true,
draggable: true,
```
**Atom düğüm:** içine yazılmaz, tek parça seçilir ve sürüklenir. Çizim ve alt yazı düğümün **özellikleridir** (`attrs.visual`, `attrs.caption`), metni değil; `FigureView`'daki seçim kutusu ve metin kutusuyla değişir.

```ts
const position = $from.depth > 0 ? $from.after(1) : $from.pos;
return commands.insertContentAt(position, figure);
```
`$from.after(1)`: imlecin içinde bulunduğu en üst bloğun bittiği yer. Görsel bir listenin ya da not kutusunun içinde duramaz; imleç oradayken düz ekleme o bloğu ikiye bölerdi. Böylece görsel her zaman bloğun altına gelir.

`addNodeView() { return ReactNodeViewRenderer(FigureView); }`: düğüm editörde React bileşeniyle çizilir; sitedeki çizimle (`ProductMock`) aynı görünür.

## Phase 7b: yüklenen görseller
`image` ve `alt` nitelikleri eklendi. Kopyala-yapıştırda kaybolmamaları için `data-image` ve `data-alt` olarak yazılır.

## Kullanılan kavramlar
- **Atom node**, **node attributes**, **NodeView**, **resolved position** (`$from`).

## Bağlantılı dosyalar
- `FigureView.tsx`, `extensions.ts`, `EditorToolbar.tsx`, `src/features/posts/components/ArticleBody.tsx`
