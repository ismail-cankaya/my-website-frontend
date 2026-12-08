# `src/features/posts/mock-data/news-posts.ts`

> **Özet:** İki sahte haber (TR + EN): Saha Ekibi'nin yeni sürümü ve Rapor Merkezi'nin lansmanı.

## Ne işe yarar?
Haber listesini, blog ile haberin karışık gösterildiği "Son yazılar" bölümünü ve yanlış tür yönlendirmesini (`/tr/blog/saha-ekibi-yeni-surum` → `/tr/haberler/...`) denemek için. Haberler projelerdeki ürünlere bağlanır (Saha Ekibi, Rapor Merkezi), içerik site içinde tutarlı kalır.

## Kod üzerinden açıklama
```ts
author: siteConfig.name,
```
Haberleri şirket yazar. Şirket adı elle yazılmaz, **tek marka dosyasından** (`src/config/site.ts`) gelir; ad belli olunca yalnızca orası değişir (CLAUDE.md kuralı). `ArticleHeader` yazar şirketin kendisiyse alttaki "Şirket Adı" satırını tekrar etmez.

## Kullanılan kavramlar
- **Mock data**, **Single source of truth (marka bilgisi)**

## Bağlantılı dosyalar
- `builders.ts`, `index.ts`, `src/config/site.ts`
