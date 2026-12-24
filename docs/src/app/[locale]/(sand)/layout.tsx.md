# `src/app/[locale]/(sand)/layout.tsx`

> **Özet:** Kum (açık) temalı sayfaların ortak layout'u. Phase 3'te blog ve haber yazılarının detay sayfaları bu grubun içine eklenecek.

## Ne işe yarar?
Karar 005: uzun okuma yapılan sayfalar (yazı detayları) açık zeminlidir, çünkü açık zeminde koyu metin uzun okumada gözü daha az yorar. `(navy)` grubuyla birebir aynı yapıdadır; tek fark `theme="sand"`.

Phase 3'te dosya yapısı şöyle olacak:
```
(sand)/
  blog/[slug]/page.tsx   →  /tr/blog/yazi-adi
  news/[slug]/page.tsx   →  /tr/news/haber-adi
```
Blog **listesi** ise tanıtım sayfası olduğu için `(navy)` grubundadır. Aynı `/blog` adres ağacı iki farklı gruba bölünebilir; route group'lar adresi etkilemediği için bu mümkündür.

## Kod üzerinden açıklama
```tsx
return <PageShell theme="sand">{children}</PageShell>;
```

## Phase 7d–7e: kişisel site
`PageShell` yerine `SiteFrame` kullanılır.

## Bağlantılı dosyalar
- `src/components/layout/PageShell.tsx`, `(navy)/layout.tsx`, `template.tsx`

## Dikkat
- Bu grupta henüz sayfa yok; layout ilk yazı sayfası eklenince devreye girecek.
