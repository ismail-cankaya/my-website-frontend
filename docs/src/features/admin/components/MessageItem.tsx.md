# `src/features/admin/components/MessageItem.tsx`

> **Özet:** Gelen kutusundaki bir mesaj.

## Ne işe yarar?
`<details>` ile açılan bir satır: ad, konu, zaman; açılınca metin ve işlemler.

## Nasıl çalışır? (adım adım)
1. Okunmamış mesaj açılınca okundu işaretlenir.
2. "E-postayla yanıtla", konu satırı hazır bir `mailto:` bağlantısıdır.
3. Silme onay ister. Her işlemden sonra `router.refresh()` listeyi ve menüdeki sayıyı yeniler.

## Kullanılan kavramlar
- **details / summary:** JavaScript olmadan açılıp kapanan HTML öğesi.

## Bağlantılı dosyalar
- `src/features/admin/browserApi.ts`: istekler
- `src/features/admin/components/ConfirmDialog.tsx`: silme onayı

## Dikkat / sık yapılan hatalar
- Mesaj düz metin olarak çizilir; içindeki HTML çalışmaz.
