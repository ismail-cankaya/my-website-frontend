# `src/features/posts/readingTime.test.ts`

> **Özet:** Kelime sayımının iç içe düğümlere inebildiğini ve okuma süresinin doğru yuvarlandığını test eder.

## Ne test ediliyor?
1. Başlık, liste içindeki paragraf ve görsel açıklaması dahil bütün kelimeler sayılır; boş paragraf sorun çıkarmaz (toplam 6).
2. 201 kelime → 2 dakika (yukarı yuvarlama).
3. Boş gövde → 1 dakika (asla 0 değil).

```ts
function bodyWithWords(count: number): PostBody { ... }
```
Testin kendi küçük yardımcısı: istenen sayıda kelimelik bir gövde kurar. Böylece test sahte yazı verisine bağlı kalmaz (**test fixture**).

## Kullanılan kavramlar
- **Unit test**, **Edge case (uç durum)**, **Test fixture**

## Bağlantılı dosyalar
- `readingTime.ts`
