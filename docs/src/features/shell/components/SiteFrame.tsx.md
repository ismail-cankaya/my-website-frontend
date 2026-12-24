# `src/features/shell/components/SiteFrame.tsx`

> **Özet:** Her sayfanın çerçevesini içerikle doldurur.

## Ne işe yarar?
`PageShell` yalnızca çizer; neyin gösterileceğine burada karar verilir: haber varsa menüde "Haberler", profil doluysa alt bilgide konum ve hesaplar.

## Nasıl çalışır? (adım adım)
1. API yanıt vermezse sayfa yine açılır: haber bağlantısı ve hesaplar gizlenir.

## Kullanılan kavramlar
- **Container / Presentational:** Veriyi okuyan ve çizen bileşenlerin ayrılması.

## Bağlantılı dosyalar
- `src/components/layout/PageShell.tsx`: çerçeve
