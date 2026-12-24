# `src/lib/media.ts`

> **Özet:** Yüklenen dosyaların adresleri ve `ContentImage` türü.

## Ne işe yarar?
İçerik bir görseli kimliği ve ölçüsüyle tutar; bu dosya kimlikten adres üretir.

## Nasıl çalışır? (adım adım)
1. `getImageUrl`: tam boy WebP.
2. `getImageSrcSet`: 800 piksellik küçük kopya ve tam boy; görsel zaten küçükse `undefined`.
3. `getDocumentUrl`: PDF adresi.

## Kullanılan kavramlar
- **srcset:** Tarayıcıya aynı görselin birden fazla boyunu sunar; ekrana uygun olanı o seçer.

## Bağlantılı dosyalar
- `src/components/ui/MediaImage.tsx`: kullanan
