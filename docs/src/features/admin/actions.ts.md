# `src/features/admin/actions.ts`

> **Özet:** İşlem çubuğunda hangi isteğe bağlı butonların görüneceğine karar verir: "Değişiklikleri at" ve "Yayından kaldır". Kaydet, Önizle, Yayınla ve Sil her zaman vardır.

## Kurallar
| Durum | Değişiklikleri at | Yayından kaldır |
|---|---|---|
| Taslak (hiç yayınlanmamış) | yok (dönülecek yayın hâli yok) | yok |
| Yayında, değişiklik yok, form temiz | yok | var |
| Yayında, kaydedilmiş ya da kaydedilmemiş değişiklik var | var | var |
| Yayından kaldırılmış, değişiklik var | var | yok |

"Değişiklikleri at" sunucudaki taslağı son yayın hâline döndürür; formdaki kaydedilmemiş değişiklikler de gider. Bu yüzden `isDirty` (formda kaydedilmemiş değişiklik) de bu butonu açar.

## Kullanılan kavramlar
- **Pure function**: aynı girdiye her zaman aynı cevap; arayüzden ayrı test edilir.

## Bağlantılı dosyalar
- `types.ts` (`DraftState`), `components/ActionBar.tsx` (Görev 8), `actions.test.ts`
