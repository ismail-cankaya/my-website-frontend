# `src/features/admin/components/ProjectGeneralFields.tsx`

> **Özet:** Formun "Genel" paneli: iki dilde aynı olan alanlar. Yıl, görsel, teknolojiler, "öne çıkan proje" onay kutusu ve sonuç metrikleri.

## Nasıl çalışır?
Her alan `onChange({ alan: değer })` ile yalnızca değişen kısmı bildirir; `ProjectEditor` onu içeriğe katar. `errorFor(yol)` API'nin bu alan için döndürdüğü hatanın çevrilmiş metnidir (teknolojiler `TagListInput` ile, proje sınırlarıyla girilir).

Onay kutusunun açıklaması ("Ana sayfadaki projeler bölümünde gösterilir.") `aria-describedby` ile bağlıdır: ekran okuyucu adı kısa ("Öne çıkan proje") okur, açıklamayı ayrıca söyler.

## Phase 7b: yüklenen görseller
Görsel alanı ve bağlantı alanları eklendi.

## Bağlantılı dosyalar
- `NumberField.tsx`, `VisualSelect.tsx`, `TagListInput.tsx`, `MetricsEditor.tsx`, `ProjectEditor.tsx`
