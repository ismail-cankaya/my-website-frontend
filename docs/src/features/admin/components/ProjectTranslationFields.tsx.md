# `src/features/admin/components/ProjectTranslationFields.tsx`

> **Özet:** Bir dilin metin alanları: başlık, adres (slug), kategori, ana cümle, özet, platform, rol, problem, çözüm, sonuç. Uzun metinler çok satırlı.

## Nasıl çalışır?
- `FIELDS` dizisi alanların sırasını ve hangilerinin çok satırlı olduğunu tek yerde tutar.
- `maxLength` backend sınırlarından (`PROJECT_TEXT_LIMITS`).
- Adres alanının altında: "Başlıktan önerilir. Elle değiştirirseniz öneri durur."
- Hata yolu `translations.<dil>.<alan>` (ör. `translations.en.title`).
- Kapsayıcıda `lang={locale}`: İngilizce alanlarda tarayıcının yazım denetimi ve ekran okuyucu telaffuzu İngilizceye geçer.

## Phase 7b: yüklenen görseller
Her dilde "Alternatif metin" alanı eklendi.

## Bağlantılı dosyalar
- `src/components/ui/TextField.tsx`, `ProjectEditor.tsx`
