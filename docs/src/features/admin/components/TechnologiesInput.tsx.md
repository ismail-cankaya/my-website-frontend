# `src/features/admin/components/TechnologiesInput.tsx`

> **Özet:** Teknolojiler etiket olarak girilir: ad yazılır, Enter'a ya da virgüle basılınca listeye eklenir; her etiketin "kaldır" (×) butonu vardır.

## Nasıl çalışır?
- Boş ad ve listede zaten olan ad (büyük/küçük harf farkı gözetmeden, Türkçe kurallarıyla: `toLocaleLowerCase("tr")`) eklenmez.
- En çok 20 teknoloji (`PROJECT_LIMITS.technologies`); dolunca kutu devre dışı ve yardım metni "En çok 20 teknoloji eklenebilir." olur.
- Bir ad en çok 50 karakter (`maxLength`).
- Kutudan çıkınca (`onBlur`) yazılmış ad da eklenir: Enter'a basmayı unutan admin yazdığını kaybetmez.
- "Kaldır" butonlarının adı "Next.js kaldır" gibidir (ekran okuyucu için).

## Kullanılan kavramlar
- **Controlled input**, **keyboard handling** (`onKeyDown`, `preventDefault`).

## Bağlantılı dosyalar
- `TechnologiesInput.module.css`, `ProjectGeneralFields.tsx`, `TechnologiesInput.test.tsx`
