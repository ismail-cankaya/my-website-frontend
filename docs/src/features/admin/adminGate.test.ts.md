# `src/features/admin/adminGate.test.ts`

> **Özet:** Admin kapısının ve dönüş adresi kontrolünün birim testleri.

## Testler
| Test | Beklenen |
|---|---|
| `/admin`, `/admin/` | `/admin/projects` |
| çerezsiz `/admin/projects/abc` | `/admin/login?next=%2Fadmin%2Fprojects%2Fabc` |
| `/admin/login` | yönlendirme yok |
| çerezli `/admin/projects` | yönlendirme yok |
| çerezsiz `/en/preview/projects/abc` | giriş sayfası + `next` |
| `/en/projects`, `/administrator` | yönlendirme yok (site ve benzer adlar etkilenmez) |
| `safeNextPath` panel/önizleme adresi | aynen |
| `//evil.com`, `/\evil.com`, `/admin//evil.com`, `https://…`, `javascript:…`, `/blog`, boş, `null` | `/admin/projects` |

Son grup **open redirect** saldırısının bilinen biçimlerini dener (bkz. `adminGate.ts.md`).

## Bağlantılı dosyalar
- `adminGate.ts`
