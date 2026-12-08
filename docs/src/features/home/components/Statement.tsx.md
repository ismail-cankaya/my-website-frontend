# `src/features/home/components/Statement.tsx`

> **Özet:** Ana sayfanın ikinci bölümü: şirketin nasıl çalıştığını anlatan tek, büyük bir paragraf. Kelimeleri kaydırdıkça aydınlanır.

## Nasıl çalışır?
Metni `home.statement` çevirisinden alır ve `WordHighlight` hareket bileşenine verir. Bu dosyada hareket kodu yoktur; mimari kural gereği animasyonlar yalnızca `components/motion/` altındadır.

## Kod üzerinden açıklama
```tsx
const t = useTranslations("home");
```
Bu bileşen `async` değildir. next-intl'in `useTranslations` hook'u senkron **Server Component**'lerde de çalışır. Aynı bileşen gerekirse istemcide de kullanılabilir ve testlerde kolayca çizilir.

## Kullanılan kavramlar
- **Separation of concerns:** İçerik (Statement) ve hareket (WordHighlight) ayrı dosyalarda.

## Bağlantılı dosyalar
- `Statement.module.css`, `src/components/motion/WordHighlight.tsx`
