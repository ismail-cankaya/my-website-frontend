# `src/features/admin/display.test.ts`

> **Özet:** Başlık seçimi, dört durum ve "ne zaman" metninin testleri (sabit bir "şimdi" ile: 2026-12-11 12:00 UTC).

| Test | Beklenen |
|---|---|
| `{ tr: "  ", en: "Task" }` | `"Task"` (yalnızca boşluk boş sayılır) |
| ikisi boş | `"Adsız proje"` |
| dört durum | `draft`, `published`, `changed`, `unpublished` |
| 30 sn, 5 dk, 2 sa, 26 sa önce | "şimdi", "5 dakika önce", "2 saat önce", "dün" |
| 10 gün önce | "1 Ara 2026" |

## Bağlantılı dosyalar
- `display.ts`
