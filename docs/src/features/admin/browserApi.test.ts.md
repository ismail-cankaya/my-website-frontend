# `src/features/admin/browserApi.test.ts`

> **Özet:** Tarayıcı fonksiyonlarının doğru adrese, doğru yöntemle ve doğru gövdeyle istek attığını sınar (sahte `fetch` ile).

## Testler
| Test | Beklenen istek |
|---|---|
| `saveProject({ id: "p1", version: 3, content })` | `PUT /api/v1/admin/projects/p1`, gövde `{ version: 3, content }` |
| `reorderProjects(["b", "a"])` | `PUT /api/v1/admin/projects/order`, gövde `{ ids: ["b", "a"] }` |
| `signIn("a@b.c", "pw")` | `POST /api/v1/auth/login`; dönen değer yanıttaki `data.user` |

`sentRequest` yardımcısı sahte `fetch`'in ilk çağrısından adresi, yöntemi ve JSON gövdeyi çıkarır. Test içeriği (`content`) dosyanın başında elle kurulur.

## Bağlantılı dosyalar
- `browserApi.ts`, `src/lib/api-client.ts`
