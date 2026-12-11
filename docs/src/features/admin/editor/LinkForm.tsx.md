# `src/features/admin/editor/LinkForm.tsx`

> **Özet:** Araç çubuğunun altında açılan küçük form: bağlantının adresi, "Uygula", (bağlantı varsa) "Bağlantıyı kaldır", "Vazgeç". İzin verilmeyen adreste kırmızı uyarı; form açık kalır.

## Nasıl çalışır?
- Enter uygular, Escape kapatır. Tıklamayla açıldığı için kutu hemen odak alır (`autoFocus`).
- `<form>` değil `<div role="group">`: yazı formunun içinde bir `<form>` geçersiz HTML olurdu (iç içe form). Enter bu yüzden elle işlenir.
- Uyarı, yardım metninin yerini alır ve aynı `aria-describedby` ile kutuya bağlıdır; ekran okuyucu kutuya dönünce uyarıyı okur.
- Yazmaya başlayınca uyarı kalkar.

## Kullanılan kavramlar
- **Controlled input**, **inline validation**, **ARIA group**.

## Bağlantılı dosyalar
- `LinkForm.module.css`, `linkCommands.ts`, `PostBodyEditor.tsx`
