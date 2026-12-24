# `src/features/admin/components/PostGeneralFields.tsx`

> **Özet:** Yazı formunun "Genel" paneli: iki dilde aynı olan alanlar. Tür (Blog / Haber), kapak çizimi ve salt okunur **yayın tarihi** ("4 Aralık 2026" ya da "Henüz yayınlanmadı").

## Nasıl çalışır?
- Tür bir seçim kutusudur; değer önce bilinen türlerle karşılaştırılır (`toPostType`), tip dönüşümü (`as`) kullanılmaz.
- Kapak, projelerdeki çizim seçimidir (`VisualSelect`, etiketi "Kapak"). Yayınlamak için gerekli; seçilmemişse yayında "Yayınlamak için gerekli." görünür.
- `onChange({ type })` / `onChange({ cover })` yalnızca değişen kısmı bildirir.
- Yayın tarihi formun içeriği değildir: API ilk yayında yazar, `publishedAt` prop'u kaydedilmiş taslaktan gelir. Bir tanım listesiyle (`<dl>`, `<dt>`, `<dd>`) gösterilir, değer `<time dateTime>` içindedir (`formatDate`, Türkçe).

## Phase 7b: yüklenen görseller
Kapak görseli alanı eklendi.

## Bağlantılı dosyalar
- `PostGeneralFields.module.css`, `VisualSelect.tsx`, `PostEditor.tsx`
