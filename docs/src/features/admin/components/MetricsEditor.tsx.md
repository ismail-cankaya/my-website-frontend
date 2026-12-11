# `src/features/admin/components/MetricsEditor.tsx`

> **Özet:** Sonuç metrikleri ("%40 daha az toplantı süresi"): her metrik bir satır; değer, biçim (sayı / yüzde / kat), ondalık basamak (otomatik ya da 0–3) ve iki dilde etiket. Ekle (6'da durur), sil, yukarı/aşağı taşı.

## Nasıl çalışır?
- Her satır bir `<fieldset>` + `<legend>` ("Metrik 1"): ekran okuyucu "Metrik 2, Değer" diye okur; aynı etiketli alanlar birbirine karışmaz.
- Sayı yalnızca bir kez girilir; etiket her dilde ayrı (Karar: sayılar dilden bağımsız).
- `errorFor("metrics.0.label.en")`: API bir metrik alanını reddederse hata o alanın altında görünür (Görev 8).
- Satır sırası sitedeki sıradır.

## Kod üzerinden açıklama
```tsx
<fieldset key={index} …>
```
Satırların kimliği yoktur (API metrikleri yalnızca sırayla tutar), bu yüzden `key` sıra numarasıdır. Taşıma sonrası React satırları yerinde günceller; değerler `metrics` dizisinden geldiği için doğru gösterilir.

## Kullanılan kavramlar
- **fieldset / legend** (form gruplama), **controlled select**.

## Bağlantılı dosyalar
- `MetricsEditor.module.css`, `NumberField.tsx`, `../types.ts` (`METRIC_FORMATS`, `PROJECT_LIMITS`), `MetricsEditor.test.tsx`
