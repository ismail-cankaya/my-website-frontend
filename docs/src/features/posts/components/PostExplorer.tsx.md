# `src/features/posts/components/PostExplorer.tsx`

> **Özet:** Blog sayfasındaki arama kutusu ve etiket süzgeci.

## Ne işe yarar?
Süzme yokken sunucunun çizdiği sayfa (`children`) aynen durur; arama başlayınca sonuç listesi gelir.

## Nasıl çalışır? (adım adım)
1. Etiket adrestedir (`?tag=`), böylece yazılardan bağlantı verilebilir.
2. Adres yalnızca tarayıcıda bilinir; o ana kadar `Suspense` süzgeçsiz sayfayı gösterir. Arama kutusu `Suspense` dışındadır: yeniden çizilseydi yazılan kaybolurdu.

## Kullanılan kavramlar
- **Progressive enhancement:** Sayfa JavaScript olmadan da okunur.

## Bağlantılı dosyalar
- `src/features/posts/filterPosts.ts`: kurallar
