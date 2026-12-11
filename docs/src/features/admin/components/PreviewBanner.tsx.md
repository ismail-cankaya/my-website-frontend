# `src/features/admin/components/PreviewBanner.tsx`

> **Özet:** Önizleme sayfasının üstündeki şerit: "Önizleme — yayında değil" ve "Düzenlemeye dön" bağlantısı. Sitenin dilinde yazılır (`preview` ad alanı: TR/EN).

## Nasıl çalışır?
- `panel`: şeridin tonu, sayfanın zemininin tersi (Karar 005: zemin değişmez, farklı ton yalnızca yuvarlak panel olarak gelir). Lacivert proje önizlemesinde `sand`, kum zeminli yazı önizlemesinde `navy`.
- `editorPath`: dönülecek formun adresi (`/admin/projects/<id>` ya da `/admin/posts/<id>`); şerit hangi içerik türünde olduğunu bilmez.
- Bağlantı sade bir `<a>`: panel ayrı bir kök layout'ta, tam sayfa yüklemesi zaten olacak.
- `role="note"`: ekran okuyucu için "ana içeriğe ek bilgi".

## Bağlantılı dosyalar
- `PreviewBanner.module.css`, `src/app/[locale]/(navy)/preview/projects/[id]/page.tsx`, `src/app/[locale]/(sand)/preview/posts/[id]/page.tsx`, `src/messages/tr.json` / `en.json` (`preview`)
