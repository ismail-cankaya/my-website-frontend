# `e2e/posts.spec.ts`

> **Özet:** Blog ve haber sayfalarını gerçek tarayıcıda uçtan uca test eder: liste → makale, tema, içerik, dil değişimi, yönlendirmeler, hreflang ve 404.

## Ne test ediliyor?
1. Blog listesi lacivert; bir yazıya tıklanınca doğru adres, doğru başlık ve **kum** tema.
2. Haber listesi yalnızca haberleri gösterir (başlıklar sırasıyla).
3. Makalede İngilizce tarih (`December 4, 2026`), okuma süresi, kod bloğu, "Tags" listesi ve "More posts" başlığı var.
4. Haber sayfasında dil değiştirilince İngilizce slug'lı adrese gidilir.
5. Başka dilin slug'ı ve başka türün slug'ı **gerçek 307** ile doğru adrese yönlendirilir (`request.get` + `maxRedirects: 0`: yönlendirme izlenmez, yanıtın kendisine bakılır).
6. `hreflang="en"` bağlantısı İngilizce slug'ı gösterir.
7. Olmayan bir yazı kum temalı 404 sayfasını ve `noindex` etiketini gösterir (Cache Components'te durum kodu 200'dür; Phase 3a notu).

## Phase 7g: arama, etiketler, RSS
Arama, etiket ve RSS testleri eklendi.

## Kullanılan kavramlar
- **End-to-end testing (Playwright)**, **API request testing (`request` fixture)**, **Rol tabanlı seçiciler**

## Bağlantılı dosyalar
- `src/features/posts/`, `src/app/[locale]/(sand)/`, `e2e/projects.spec.ts` (aynı kalıp)
