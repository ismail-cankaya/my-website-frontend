# `src/proxy.ts`

> **Özet:** Her sayfa isteğinden önce çalışan kapı görevlisi. Phase 6'dan beri önce admin kapısına bakar: `/admin` ve önizleme sayfalarında oturum çerezi yoksa giriş sayfasına yönlendirir; `/admin`'i dil yönlendirmesinden ayırır. Dili olmayan adresi dil ön ekine yönlendirir (`/` → `/tr`) ve dile göre yazılmış adresi doğru klasöre bağlar (`/tr/projeler` → `projects` klasörü).

## Ne işe yarar?
Next.js 16'da `middleware.ts`'in yeni adı **Proxy**'dir. İstek sayfaya ulaşmadan önce burada işlenir. Bu dosya yalnızca next-intl'in hazır proxy'sini `routing` ayarıyla kurar:
- `/` → tarayıcı diline veya kayıtlı çereze göre `/tr` ya da `/en` (307 yönlendirme).
- `/tr/projeler` → içeride `/tr/projects` sayfası (rewrite, adres değişmez).
- `/tr/projects` → `/tr/projeler` (yanlış dildeki adres düzeltilir).

## Kod üzerinden açıklama
```ts
export default createProxy(routing);
```
Kuralların tamamı `routing.ts`'ten gelir; bu dosyada kural yazılmaz.

```ts
matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
```
Proxy'nin hangi adreslerde çalışacağını söyleyen düzenli ifade (regex). `(?!...)` bir **negative lookahead**'dir: "şunlarla başlamıyorsa" demektir. Hariç tutulanlar: `api`, Next.js'in iç dosyaları (`_next`), ve içinde nokta olan dosya adları (`icon.svg`, `robots.txt`).

**Phase 3a'da düzeltilen hata:** Eskiden burada `"\."` yazıyordu. JavaScript metninde `\.` özel bir kaçış değildir ve sadece `.` olarak kalır. Regex'te tek başına `.` "herhangi bir karakter" demektir. Sonuçta `.*.*` neredeyse her adresle eşleşti ve proxy yalnızca `/` adresinde çalıştı. Dile göre adresler gelene kadar bu fark edilmedi. Doğrusu `"\\."`: metinde `\.` olarak kalır, regex'te "gerçek nokta" demektir.

## Kullanılan kavramlar
- **Proxy (eski adıyla Middleware):** İstek ile sayfa arasında çalışan katman.
- **Regex, negative lookahead, string escaping:** Metin içindeki ters eğik çizginin bir kez JavaScript, bir kez regex tarafından yorumlanması.

## Bağlantılı dosyalar
- `src/lib/i18n/routing.ts`: kurallar
- `e2e/i18n.spec.ts`, `e2e/projects.spec.ts`: yönlendirmelerin testleri

## Dikkat
- Proxy her istekte çalışır; burada veritabanı ya da API çağrısı gibi yavaş işler yapılmaz.

## Admin kapısı (Phase 6)
```ts
const redirectTo = getAdminGateRedirect(pathname, request.cookies.has(SESSION_COOKIE));
if (redirectTo) return NextResponse.redirect(new URL(redirectTo, request.url));
if (isAdminPath(pathname)) return NextResponse.next();
return intlProxy(request);
```
Sıra:
1. **Kapı:** `adminGate.ts` "bu isteği başka yere gönder" derse 307 yönlendirme (`/admin` → `/admin/projects`; çerezsiz `/admin/...` ya da `/tr/preview/...` → `/admin/login?next=…`).
2. **Panel dilsizdir:** `/admin/...` next-intl'e hiç verilmez; verilseydi `/tr/admin/...`'e yönlendirirdi.
3. Geri kalan her şey eskisi gibi next-intl'e.

Kapı yalnızca çerezin **varlığına** bakar, geçerliliğine değil: süresi dolmuş bir çerezle gelen admin sayfaya ulaşır, sayfa API'ye sorar (`/auth/me` → 401) ve giriş sayfasına yönlendirir. Proxy her istekte çalıştığı için burada ağ isteği yapılmaz.
