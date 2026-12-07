# `src/proxy.ts`

> **Özet:** Her sayfa isteğinden önce çalışan kod. Ziyaretçi `/` adresine geldiğinde onu tarayıcı diline göre `/tr` veya `/en` adresine yönlendirir.

## Ne işe yarar?
Sitedeki her sayfa bir dil ön ekiyle başlar (`/tr/projects`, `/en/projects`). Ziyaretçi dil belirtmeden geldiğinde hangi dile gideceğine bu dosya karar verir. Next.js 16'da bu dosyanın adı **Proxy**'dir; eski sürümlerde `middleware.ts` deniyordu.

## Nasıl çalışır? (adım adım)
1. Tarayıcı bir adres ister, ör. `/`.
2. Next.js isteği sayfaya ulaşmadan önce `proxy.ts`'e verir.
3. next-intl şu sırayla dil seçer: önce adresteki dil, sonra daha önce seçilmiş dil çerezi (`NEXT_LOCALE`), sonra tarayıcının `Accept-Language` başlığı, en son varsayılan dil `tr`.
4. Gerekirse `/tr` adresine yönlendirir (HTTP 307).
5. Adres dil içermiyorsa ama başka bir yol varsa (ör. `/hakkimizda`), başına dil eklenir: `/tr/hakkimizda`.

## Kod üzerinden açıklama
```ts
export default createProxy(routing);
```
Bütün mantığı next-intl sağlar. Biz yalnızca dil ayarlarını (`routing`) veririz. Kendi yönlendirme kodumuzu yazmıyoruz, çünkü dil seçimi (çerez, başlık, öncelik sırası) hata yapmaya açık bir iştir.

```ts
matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
```
Bu bir **düzenli ifade (regex)**. Anlamı: "api, _next, _vercel ile başlamayan ve içinde nokta olmayan bütün yollar". Böylece `/favicon.ico`, `/robots.txt` veya Next.js'in kendi dosyaları (`/_next/...`) yönlendirmeye takılmaz. `(?!...)` "şununla başlamıyorsa" demektir (negative lookahead).

## Kullanılan kavramlar
- **Proxy / Middleware:** İstek ile sayfa arasına giren, isteği değiştirebilen veya yönlendirebilen katman.
- **Content negotiation:** Sunucunun, tarayıcının `Accept-Language` gibi başlıklarına göre içerik seçmesi.
- **Chain of Responsibility:** İsteğin sırayla işleyicilerden geçmesi; proxy zincirin ilk halkasıdır.

## Bağlantılı dosyalar
- `src/lib/i18n/routing.ts`: dil listesi ve varsayılan dil
- `e2e/i18n.spec.ts`: yönlendirmenin testleri

## Dikkat
- Adında nokta olan sayfa yolları (ör. `/v1.2`) proxy'den geçmez. Böyle bir sayfa gerekirse `matcher` güncellenmelidir.
