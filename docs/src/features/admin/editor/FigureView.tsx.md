# `src/features/admin/editor/FigureView.tsx`

> **Özet:** Görselin editördeki görünümü: solda küçük çizim, sağda "Çizim" seçimi, "Alt yazı" kutusu ve "Görseli kaldır". Değişiklikler düğümün özelliklerine yazılır (`updateAttributes`).

## Nasıl çalışır?
- Tiptap bu bileşeni bir **NodeView** olarak çizer ve `node`, `updateAttributes`, `deleteNode`, `selected` verir.
- `NodeViewWrapper as="figure"`: düğümün kök elemanı; `contentEditable={false}` alanlar editörün yazma alanı sayılmaz. Tiptap, içindeki `input` ve `select` olaylarını editöre iletmez; kutuya yazmak belgeyi değiştirmez, yalnızca alt yazıyı.
- `selected`: görsel bir bütün olarak seçiliyken Kobalt çerçeve (vurgu).
- Alt yazı en çok 300 karakter (`POST_LIMITS.figureCaption`).
- Çizim adları projelerdeki seçimle aynı metinlerden gelir (`admin.form.visuals`).

## Phase 7b: yüklenen görseller
Görsel yükleme düğmesi, alternatif metin ve görseli kaldırıp çizime dönme eklendi.

## Kullanılan kavramlar
- **NodeView**, **controlled input**, **portal** (Tiptap React bileşeni editörün içine yerleştirir; çeviri bağlamı yine çalışır).

## Bağlantılı dosyalar
- `Figure.ts`, `FigureView.module.css`, `src/components/ui/ProductMock.tsx`
