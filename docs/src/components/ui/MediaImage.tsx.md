# `src/components/ui/MediaImage.tsx`

> **Özet:** Yüklenen bir görseli gösterir.

## Ne işe yarar?
Düz `<img>` kullanır: API görselleri zaten web boyunda WebP’ye çevirir, Next.js’in yapacağı iş kalmaz.

## Nasıl çalışır? (adım adım)
1. `srcSet` ve `sizes` ile tarayıcı doğru boyu indirir.
2. `width` ve `height` görselin yerini önceden ayırır; sayfa yüklenirken kaymaz.
3. `loading="lazy"`: ekrana yaklaşınca indirilir.

## Kullanılan kavramlar
- **Layout shift (CLS):** Sonradan gelen öğelerin sayfayı itmesi.

## Bağlantılı dosyalar
- `src/lib/media.ts`: adresler
- `src/components/ui/ContentVisual.tsx`: görsel ya da çizim

## Dikkat / sık yapılan hatalar
- `alt` boşsa görsel süs sayılır; yanındaki metin onu anlatıyorsa boş bırakılır.
