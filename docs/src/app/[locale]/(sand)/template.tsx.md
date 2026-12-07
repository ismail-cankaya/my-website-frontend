# `src/app/[locale]/(sand)/template.tsx`

> **Özet:** Kum temalı sayfalarda da aynı sayfa giriş animasyonunu oynatan template.

## Ne işe yarar?
`(navy)/template.tsx` ile aynı işi yapar. Her route group kendi template'ine sahip olmalıdır; template'ler gruplar arasında paylaşılmaz. İki dosya aynı motion bileşenini kullandığı için davranış tek yerde (`PageTransition`) tanımlı kalır.

## Bağlantılı dosyalar
- `src/components/motion/PageTransition.tsx`, `(navy)/template.tsx`
