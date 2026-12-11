# `e2e/admin/signIn.ts`

> **Özet:** Panel testlerinin ortak yardımcıları: test admin'inin bilgileri, giriş formunu doldurma, giriş yapma ve "Yeni proje" ile boş bir proje açma.

## Fonksiyonlar
| Ad | Ne yapar |
|---|---|
| `ADMIN` | E-posta ve şifre: `E2E_ADMIN_EMAIL` / `E2E_ADMIN_PASSWORD` ortam değişkenleri, yoksa `.env.e2e.example`'daki değerler. |
| `API_URL` | Test API'sinin adresi (herkese açık uçları doğrudan sormak için). |
| `fillSignIn(page, password?)` | Formu doldurup "Giriş yap"a basar. |
| `signIn(page)` | Giriş yapar ve proje listesini bekler. |
| `createProject(page)` | "Yeni proje"ye basar, form açılınca adresteki id'yi döndürür. |

Her test kendi projesini açar: testler birbirinin verisine güvenmez (**test isolation**).

## Bağlantılı dosyalar
- `login.spec.ts`, `projects.spec.ts`, `editing.spec.ts`
