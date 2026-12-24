# `src/features/admin/components/TagListInput.tsx`

> **Özet:** Kısa adlardan oluşan bir liste, etiket olarak girilir: ad yazılır, Enter'a ya da virgüle basılınca listeye eklenir; her etiketin "kaldır" (×) butonu vardır. Projenin teknolojileri ve yazının etiketleri bu bileşenle girilir.

## Prop'lar
| Prop | Anlamı |
|---|---|
| `label`, `hint`, `fullHint` | Çevrilmiş metinler: alanın adı, yardım metni, liste dolunca gösterilen yardım metni. |
| `removeLabel(name)` | "Kaldır" butonunun adı ("Next.js kaldır"), ekran okuyucu için. |
| `max`, `maxLength` | Kaç ad eklenebilir, bir ad en çok kaç karakter (API'nin sınırları: `PROJECT_LIMITS`, `POST_LIMITS`). |
| `value`, `onChange`, `error` | Kontrollü bileşen: liste dışarıda tutulur. |

## Nasıl çalışır?
- Boş ad ve listede zaten olan ad (büyük/küçük harf farkı gözetmeden, Türkçe kurallarıyla: `toLocaleLowerCase("tr")`) eklenmez.
- Liste dolunca kutu devre dışı kalır ve yardım metni `fullHint` olur.
- Kutudan çıkınca (`onBlur`) yazılmış ad da eklenir: Enter'a basmayı unutan admin yazdığını kaybetmez.

Phase 6a'da adı `TechnologiesInput`'tu ve metinleri kendisi çeviriyordu. 6b'de yazı etiketleri de aynı davranışı isteyince metinler ve sınırlar prop oldu; bileşen ne listesi olduğunu bilmez.

## Phase 7d
Virgülle ayrılmış birden çok ad birlikte yapıştırılabilir. Etiket satırının yeri baştan ayrılır: alandan çıkınca etiket eklenir ve sayfa kayarsa tıklanan düğme farenin altından kaçıyordu.

## Kullanılan kavramlar
- **Controlled input**, **keyboard handling** (`onKeyDown`, `preventDefault`), **presentational component**.

## Bağlantılı dosyalar
- `TagListInput.module.css`, `ProjectGeneralFields.tsx`, `PostTranslationFields.tsx`, `TagListInput.test.tsx`
