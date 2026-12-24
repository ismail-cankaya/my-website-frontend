# `src/features/posts/filterPosts.ts`

> **Özet:** Blog listesinde arama ve etiket süzme.

## Ne işe yarar?
Tarayıcıda çalışır, sunucuya istek gitmez. Harfler sayfanın diline göre küçültülür: Türkçede `I` → `ı`, `İ` → `i`.

## Nasıl çalışır? (adım adım)
1. Aramadaki her kelime başlık, özet ya da etiketlerde geçmelidir.
2. Etiket büyük/küçük harfe bakılmadan karşılaştırılır.
