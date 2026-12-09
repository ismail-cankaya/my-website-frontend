# `src/features/posts/api.test.ts`

> **Özet:** Yazı Facade'ının sıralama, filtreleme, dil, yanlış adres ve ilgili yazı kurallarını test eder.

## Ne test ediliyor?
1. **getPosts:** en yeni önce; `"news"` filtresi yalnızca haber döndürür; yazı istenen dilde gelir ve okuma süresi en az 1'dir.
2. **getLatestPosts:** varsayılan olarak 3 yazı.
3. **getPost:** aynı dilde slug ile bulunur; yanlış türde veya başka dilin slug'ıyla bulunmaz (`null`).
4. **findPostAddress:** Türkçe slug'ı İngilizce adrese çevirir; bir yazının gerçek türünü söyler; bilinmeyen slug için `null`.
5. **getRelatedPosts:** mevcut yazıyı asla içermez, 2 yazı döner.
6. **getAllPostSlugs:** iki dilin slug'ları var, hiçbiri tekrar etmiyor.

```ts
expect(dates).toEqual([...dates].sort().reverse());
```
Sıranın doğruluğu, tarihlerin kendisinin sıralanmış hali ile karşılaştırılarak kontrol edilir; testte tarih değerleri tek tek yazılmaz, veri değişse de test geçerli kalır.

## Kullanılan kavramlar
- **Unit test**, **Behavior testing (davranışı test etmek)**

## Bağlantılı dosyalar
- `api.ts`
