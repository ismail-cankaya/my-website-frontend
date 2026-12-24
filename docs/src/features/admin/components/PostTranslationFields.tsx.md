# `src/features/admin/components/PostTranslationFields.tsx`

> **Özet:** Bir dilin alanları: Başlık, Adres, Özet (çok satırlı, ipucuyla), Yazar, Etiketler ve Gövde (Tiptap editörü).

## Nasıl çalışır?
- Düz metin alanları `TEXT_FIELDS` sırasıyla çizilir; uzunluk sınırları `POST_TEXT_LIMITS`.
- Etiketler `TagListInput` ile (en çok 10, etiket başına 40 karakter).
- Gövde `PostBodyEditor`; dili (`locale`) yazma alanının `lang` özelliği olur.
- Her alan değişikliği `onChange({ alan: değer })` olarak bildirir; hata yolu `translations.<dil>.<alan>`.
- Kapsayıcının `lang` özelliği: İngilizce sekmede ekran okuyucu metni İngilizce okur.

## Phase 7b: yüklenen görseller
Her dilde kapak için "Alternatif metin" alanı eklendi.

## Bağlantılı dosyalar
- `PostTranslationFields.module.css`, `TagListInput.tsx`, `../editor/PostBodyEditor.tsx`, `PostEditor.tsx`
