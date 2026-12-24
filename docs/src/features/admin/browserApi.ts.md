# `src/features/admin/browserApi.ts`

> **Özet:** Panelin **tarayıcıdan** yaptığı istekler: giriş/çıkış ve projeleri oluşturma, kaydetme, yayınlama, kaldırma, değişiklikleri atma, silme, sıralama. Hepsi sitenin kendi adresindeki `/api/v1/...`'e gider.

## Ne işe yarar?
Formlar ve butonlar (Client Component'ler) bu fonksiyonları çağırır; kendileri `fetch` yazmaz. Adresler **görelidir** (`/api/v1/admin/projects`): tarayıcı isteği sitenin kendisine atar, `next.config.ts`'teki `rewrites` onu Express'e iletir. Böylece:
- oturum çerezi kendiliğinden gönderilir (aynı adres),
- tarayıcı `Origin` başlığına sitenin adresini yazar; Express'in CSRF kontrolü (`requireSameOrigin`) bunu bekler.

## Fonksiyonlar
| Fonksiyon | İstek | Döner |
|---|---|---|
| `signIn(email, password)` | `POST /auth/login` | `AdminUser` |
| `signOut()` | `POST /auth/logout` | — |
| `createProject(content)` | `POST /admin/projects` | yeni taslak |
| `saveProject({ id, version, content })` | `PUT /admin/projects/:id` | yeni `version`'lı taslak |
| `publishProject({ id, version })` | `POST …/:id/publish` | taslak (`status: published`) |
| `unpublishProject(id)` | `POST …/:id/unpublish` | taslak |
| `discardProjectChanges(id)` | `POST …/:id/discard` | yayın hâline dönmüş taslak |
| `deleteProject(id)` | `DELETE …/:id` | — |
| `reorderProjects(ids)` | `PUT /admin/projects/order` | — |

Yazılar (Phase 6b) aynı istekleri `/api/v1/admin/posts` altında yapar; sıralama yoktur:

| Fonksiyon | İstek |
|---|---|
| `createPost(content)` | `POST /admin/posts` |
| `savePost({ id, version, content })` | `PUT /admin/posts/:id` |
| `publishPost`, `unpublishPost`, `discardPostChanges`, `deletePost` | projelerdeki karşılıklarıyla aynı |

`SaveInput<Content>`: kaydetme isteğinin ortak şekli (**generic type**); proje ve yazı aynı alanları gönderir, yalnızca içerik tipi farklıdır.

`version`: formun başladığı sürüm. Arada başka biri kaydettiyse API `409 EDIT_CONFLICT` verir (**optimistic locking**, Phase 5b). Hatalar `ApiError` olarak atılır.

## Kod üzerinden açıklama
```ts
function post<T>(url: string, body?: unknown): Promise<T> {
```
Küçük yardımcılar (`post`, `put`) tekrarı önler: her fonksiyon tek satır kalır ve yalnızca "hangi adrese, ne gönderiyorum"u söyler.

## Sitenin önbelleği (Phase 7a)
`refreshSiteContent(kind)`: `POST /admin/site-content` (`kind`: `"projects"` ya da `"posts"`). API'ye değil, **sitenin kendi** Route Handler'ına gider (`src/app/admin/site-content/route.ts`): yayınlanan bir değişikliğin sitede hemen görünmesi için.

## Phase 7b: yüklenen görseller
`uploadFile`: dosyayı gövde olarak `POST /admin/media?name=…` adresine yollar.

## Phase 7c
`markMessage` ve `deleteMessage` eklendi.

## Phase 7d–7e: kişisel site
`saveProfile` eklendi.

## Kullanılan kavramlar
- **Same-origin istek**, **optimistic locking**, **Facade** (bileşenler API'nin ayrıntısını bilmez).

## Bağlantılı dosyalar
- `src/lib/api-client.ts`, `types.ts`, `serverApi.ts` (okuma tarafı)
