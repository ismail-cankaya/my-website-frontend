# `src/features/admin/display.ts`

> **Özet:** Taslakların panelde nasıl görüneceğine dair küçük kurallar: hangi başlık gösterilir, durum rozeti hangisi, "ne zaman" metni nasıl yazılır.

## Fonksiyonlar
| Fonksiyon | Örnek |
|---|---|
| `getDisplayTitle({ tr: "", en: "Task" }, "Adsız proje")` | `"Task"` (önce Türkçe, sonra İngilizce, ikisi de boşsa "Adsız proje") |
| `getStatusKind({ status: "published", hasUnpublishedChanges: true })` | `"changed"` |
| `formatUpdatedAt(iso, now)` | "şimdi", "5 dakika önce", "2 saat önce", "dün", "3 gün önce", bir haftadan eskiyse "1 Ara 2026" |

## Kod üzerinden açıklama
```ts
if (state.status === "published" && state.hasUnpublishedChanges) return "changed";
return state.status;
```
API'nin üç durumu (`draft`, `published`, `unpublished`) panelde dörde çıkar: yayında olup taslağında henüz yayınlanmamış değişiklik olan içerik "Yayında · değişiklik var" diye ayrıca gösterilir.

```ts
const relativeTime = new Intl.RelativeTimeFormat("tr", { numeric: "auto" });
```
**Intl** tarayıcının ve Node'un yerleşik dil biçimlendiricisidir: "2 saat önce", "dün", "şimdi" metinlerini Türkçe kurallarıyla kendisi üretir; koda Türkçe metin yazılmaz. `numeric: "auto"`: "1 gün önce" yerine "dün". Tarih biçiminde saat dilimi `Europe/Istanbul` sabitlenir: sunucu ve tarayıcı aynı günü yazsın.

`now` dışarıdan verilir: test sabit bir saatle çalışır, sayfa da sunucunun saatini bileşene geçirir (sunucu ve tarayıcı aynı metni üretsin, **hydration** uyuşmazlığı olmasın).

## Kullanılan kavramlar
- **Intl API**, **pure function**.

## Bağlantılı dosyalar
- `components/ProjectList.tsx`, `components/StatusBadge.tsx`, `display.test.ts`
