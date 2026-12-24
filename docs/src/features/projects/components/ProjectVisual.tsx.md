# `src/features/projects/components/ProjectVisual.tsx`

> **Özet:** Proje başlığının altındaki büyük ürün görseli: açılarak gelen bir panelde, kaydırdıkça büyüyen ekran.

## Nasıl çalışır?
Ana sayfanın vitrin bölümüyle aynı hareket dili: `PanelGrow` (panel %94 → %100) + `ScaleOnScroll` (ekran %86 → %100). Görsel projenin kendi çizim türüdür (`project.visual`).

## Phase 7b: yüklenen görseller
Yüklenen görsel varsa çizimin yerine o gösterilir.

## Kullanılan kavramlar
- **Composition:** Üç küçük bileşen (PanelGrow, Panel, ScaleOnScroll) yeni bir görünüm oluşturur; yeni hareket kodu yazılmaz.

## Bağlantılı dosyalar
- `ProjectVisual.module.css`, `src/components/motion/PanelGrow.tsx`, `ScaleOnScroll.tsx`
- `src/components/ui/Panel.tsx`, `ProductMock.tsx`
