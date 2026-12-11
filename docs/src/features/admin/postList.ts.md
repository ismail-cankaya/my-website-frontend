# `src/features/admin/postList.ts`

> **Özet:** Yazı listesinin adres kuralları: sorgudan filtre ve sayfayı okumak (`parsePostsQuery`), filtre ve sayfadan adres yazmak (`getPostsHref`), sayfa sayısı (`getPageCount`). Listenin adresi `POSTS_PATH` = `/admin/posts`.

## Kurallar
| Sorgu | Sonuç |
|---|---|
| `type=blog` / `type=news` | o tür |
| `type` yok ya da tanınmıyor (`video`) | "Tümü" (`undefined`) |
| `page=3` | 3 |
| `page` yok, `0`, `-1`, `abc`, `1.5` | 1 |
| aynı parametre iki kez (`?type=blog&type=news`) | ilki |

`getPostsHref` varsayılanları yazmaz: "Tümü" ve 1. sayfa sade `/admin/posts` olur. Aynı görünümün tek bir adresi olur.

`getPageCount` en az 1 döner: boş liste de "Sayfa 1 / 1"dir.

## Neden ayrı bir dosya?
Adres okumak ve yazmak saf fonksiyonlardır; sayfa (`page.tsx`) ve bileşenler (`PostsOverview`) aynı kuralları kullanır ve kurallar React'siz test edilir. Adresten gelen değere güvenilmez: her değer önce doğrulanır (**input validation at the boundary**).

## Bağlantılı dosyalar
- `src/app/admin/(panel)/posts/page.tsx`, `components/PostsOverview.tsx`, `postList.test.ts`
