# `src/features/admin/components/VisualSelect.tsx`

> **Özet:** Projenin görseli: gerçek resim yüklenene kadar (Phase 7b) 5 hazır çizimden (`ProductMock`) biri ya da "Seçilmedi". Seçimin yanında küçük bir önizleme.

## Nasıl çalışır?
- Yerel `<select>`: klavye ve ekran okuyucu desteği tarayıcıdan gelir.
- `""` seçeneği `null` demektir (taslakta çizim yok; yayınlamak için gerekli).
- Önizleme `ProductMock size="small"`; çizim süs olduğu için ekran okuyucudan gizlidir.

## Phase 7b: yüklenen görseller
Etiketi "Çizim" oldu; seçilen çizim yalnızca görsel yüklenmemişse görünür.

## Bağlantılı dosyalar
- `VisualSelect.module.css`, `src/components/ui/ProductMock.tsx`, `../types.ts` (`MOCK_VISUALS`)

`label` (isteğe bağlı): alanın adı. Verilmezse "Görsel"; yazı formu "Kapak" verir (Phase 6b). Aynı bileşen iki yerde de aynı davranır.
