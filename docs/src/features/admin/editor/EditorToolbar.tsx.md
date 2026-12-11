# `src/features/admin/editor/EditorToolbar.tsx`

> **Özet:** Gövdenin üstündeki araç çubuğu: paragraf biçimi menüsü (Paragraf, Ara başlık, Alt başlık, Kod bloğu), Kalın, İtalik, Kod, Bağlantı, Madde listesi, Numaralı liste, Alıntı, Not kutusu, Görsel, Geri al, Yinele.

## Nasıl çalışır?
- Durum `useEditorState` ile okunur (`readToolbarState`); imleç kalın metne girince "Kalın" basılı görünür (`aria-pressed="true"`).
- Butonlar sözcükle yazılır (simge ya da emoji yok); "Kalın" kalın, "İtalik" italik, "Kod" eş aralıklı yazı tipiyle: hem ad hem örnek.
- `onMouseDown` + `preventDefault`: fareyle basınca odak editörden çıkmaz, seçim kaybolmaz.
- Geri al / Yinele yapılacak bir şey yokken `aria-disabled`: devre dışı ama ok tuşlarıyla ulaşılabilir.

## Klavye (WAI-ARIA toolbar düzeni)
Çubukta yalnızca bir denetim Tab sırasındadır (**roving tabindex**): `tabIndex` yalnızca son odaklanılanda `0`, ötekilerde `-1`. Sağ / sol ok tuşları denetimler arasında döner. Böylece Tab çubuğu tek adımda geçer, metne ulaşır. Ok tuşları kapalı biçim menüsünün seçimini de değiştirmez (`preventDefault`).

## Kullanılan kavramlar
- **Roving tabindex**, **toggle button** (`aria-pressed`), **derived state** (`useEditorState`).

## Bağlantılı dosyalar
- `EditorToolbar.module.css`, `toolbarState.ts`, `Callout.ts`, `Figure.ts`, `PostBodyEditor.tsx`
