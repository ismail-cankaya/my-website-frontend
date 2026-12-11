# `src/features/admin/postList.ts`

> **Özet:** Yazı listelerinin adres kuralları. Blog ve haberler ayrı menü bölümleridir: `/admin/blog`, `/admin/news` (`getPostListPath`); bir yazının formu türünden bağımsız `/admin/posts/<id>` (`getPostFormPath`). Sorgudan durum süzgecini ve sayfayı okur (`parsePostsQuery`), süzgeç ve sayfadan adres yazar (`getPostsHref`), sayfa sayısını hesaplar (`getPageCount`).

## Kurallar
| Sorgu | Sonuç |
|---|---|
| `status=draft` / `published` / `unpublished` | o durum (Taslak / Yayında / Yayından kaldırıldı) |
| `status` yok ya da tanınmıyor (`deleted`) | "Hepsi" (`undefined`) |
| `page=3` | 3 |
| `page` yok, `0`, `-1`, `abc`, `1.5` | 1 |
| aynı parametre iki kez (`?status=published&status=draft`) | ilki |

`getPostsHref(type, query)` varsayılanları yazmaz: "Hepsi" ve 1. sayfa sade `/admin/news` olur. Aynı görünümün tek bir adresi olur.

`getPageCount` en az 1 döner: boş liste de "Sayfa 1 / 1"dir.

Durumlar API'nin süzgeciyle aynıdır (`GET /admin/posts?status=`): "Yayında" bekleyen değişikliği olanları da kapsar; rozet bunu ayrıca gösterir.

## Neden ayrı bir dosya?
Adres okumak ve yazmak saf fonksiyonlardır; sayfalar, bileşenler (`PostsOverview`, `PostList`, `NewPostButton`, `PostEditor`) ve `usePostActions` aynı kuralları kullanır ve kurallar React'siz test edilir. Adresten gelen değere güvenilmez: her değer önce doğrulanır (**input validation at the boundary**).

## Bağlantılı dosyalar
- `src/app/admin/(panel)/blog/page.tsx`, `src/app/admin/(panel)/news/page.tsx`, `components/PostsListPage.tsx`, `components/PostsOverview.tsx`, `postList.test.ts`
