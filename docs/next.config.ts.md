# `next.config.ts`

> **Özet:** Next.js'in ana ayar dosyası. İki şey yapar: önbellek sistemini (Cache Components) açar ve çok dil eklentisini (next-intl) uygulamaya bağlar.

## Ne işe yarar?
`next dev` veya `next build` çalıştığında Next.js önce bu dosyayı okur. Uygulamanın nasıl derleneceği ve hangi özelliklerin açık olacağı burada belirlenir. Bu dosya olmasaydı next-intl, dil dosyalarımızı nerede bulacağını bilemezdi.

## Nasıl çalışır? (adım adım)
1. `createNextIntlPlugin(...)` ile bir "sarmalayıcı" fonksiyon oluşturulur. Ona dil ayar dosyamızın yolu verilir.
2. `nextConfig` nesnesinde Next.js'in kendi ayarları yazılır.
3. Son satırda ayarlar eklentiden geçirilip dışa aktarılır: `withNextIntl(nextConfig)`.

## Kod üzerinden açıklama
```ts
const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");
```
next-intl normalde ayar dosyasını `src/i18n/request.ts` yolunda arar. Bizim mimari kuralımız i18n kodunu `lib/i18n/` altında tutmak olduğu için yolu açıkça veriyoruz.

```ts
cacheComponents: true,
partialPrefetching: true,
```
- **`cacheComponents`**: Next.js 16'nın önbellek modeli. Sayfanın değişmeyen kısmı derleme sırasında hazır HTML'e çevrilir ("statik kabuk"). Değişen kısımlar yalnızca biz istersek sunucuda her istekte üretilir. Sonuç: sayfa anında açılır.
- **`partialPrefetching`**: Kullanıcı bir bağlantının üzerine geldiğinde, gideceği sayfanın hazır kısmı önceden indirilir. Next.js bu iki ayarın birlikte yazılmasını istiyor.

```ts
allowedDevOrigins: ["192.168.56.1"],
```
- **`allowedDevOrigins`**: Yalnızca geliştirme (`next dev`) sırasında işe yarar. `next dev` iki adres yazar: `localhost:3000` ve ağ adresi (`Network:` satırı, bizde `192.168.56.1`). Next.js 16 güvenlik için, `localhost` dışındaki adreslerden gelen geliştirme isteklerini (anlık yenileme bağlantısı `/_next/hmr` gibi) engeller. Site ağ adresinden açılınca bu engel yüzünden React sayfayı hiç **hydrate** etmez (canlandırmaz): HTML görünür ama JavaScript ile çalışan hiçbir şey çalışmaz. Kelime kelime aydınlanan metin, yapışkan hikâye bölümü ve yumuşak kaydırma durur. Bu satır o adrese izin verir. Canlı sitede (`next build` + `next start`) hiçbir etkisi yoktur.

```ts
export default withNextIntl(nextConfig);
```
Bu, **Decorator / Higher-Order Function** fikridir: bir fonksiyon, ayar nesnesini alır ve üzerine kendi ayarlarını ekleyip geri verir.

## Phase 8: SEO ve erişilebilirlik
Güvenlik başlıkları eklendi, `X-Powered-By` kapatıldı.

## Phase 9: canlıda /api/v1
Canlı sunucuda `/api/v1` isteklerini Caddy doğrudan API'ye iletir; buradaki `rewrites` yalnızca yerelde ve testlerde kullanılır. Next.js ziyaretçinin adresini iletmediği için canlıda bu yol giriş sınırını bozardı.

## Kullanılan kavramlar
- **Cache Components / Partial Prerendering (PPR):** Bir sayfanın statik ve dinamik parçalarını ayırıp statik kısmı önceden üretme.
- **Plugin (eklenti):** Bir aracın davranışını, aracın koduna dokunmadan genişletmek.
- **Higher-Order Function:** Fonksiyon alan veya fonksiyon/nesne döndüren fonksiyon.
- **Hydration (canlandırma):** Sunucudan gelen hazır HTML'e tarayıcıda React'in bağlanması. Tıklamalar, animasyonlar ve durum (state) ancak bundan sonra çalışır.
- **Origin (köken):** Bir sayfanın protokol + adres + port üçlüsü. `http://localhost:3000` ile `http://192.168.56.1:3000` farklı kökenlerdir.

## Bağlantılı dosyalar
- `src/lib/i18n/request.ts`: eklentinin işaret ettiği dil ayar dosyası
- `src/proxy.ts`: dil yönlendirmesini yapan dosya

## Dikkat / sık yapılan hatalar
- Cache Components açıkken `export const dynamicParams` ve `export const runtime` gibi eski sayfa ayarları kullanılamaz; derleme hata verir.
- Ağ adresiniz değişirse (başka bir ağ kartı, başka bir bilgisayar), `next dev` çıktısındaki `Network:` adresini `allowedDevOrigins` listesine ekleyin ve sunucuyu yeniden başlatın. Belirti: sayfa açılır ama hiçbir animasyon çalışmaz, konsolda `/_next/hmr` WebSocket hatası görünür.
- `new Date()` veya `Math.random()` gibi her çalışmada farklı sonuç veren kodlar ya `"use cache"` ile önbelleğe alınmalı ya da açıkça dinamik yapılmalıdır. Bkz. `SiteFooter.tsx`.

## `rewrites` — API'ye aynı adresten gitmek (Phase 6)
```ts
async rewrites() {
  return [{ source: "/api/v1/:path*", destination: `${getApiUrl()}/api/v1/:path*` }];
},
```
Tarayıcı admin panelinden API'ye sitenin **kendi adresiyle** gider: `http://localhost:3000/api/v1/admin/projects`. Next.js sunucusu bu isteği arka planda Express'e (`API_URL`, yerelde `http://localhost:4000`) iletir ve yanıtı olduğu gibi geri verir. Bu desenin adı **reverse proxy** (ters vekil): istemci asıl sunucuyu görmez, aradaki sunucuyla konuşur.

Neden: tarayıcı için site ve API tek adres olur (**same-origin**). Giriş çerezi olduğu gibi gider, CORS'un `credentials` ayarı gerekmez, CSRF kontrolü Express'te tek yerde yapılır (`Origin` başlığı da iletilir). Karar: `my-website-docs/phases/phase-6-admin-panel.md`, Karar 2.

Dikkat:
- `rewrites` **build anında** okunur: canlıda `API_URL` `npm run build`'den önce ayarlanmalı.
- Next.js iletirken ziyaretçinin IP adresini eklemez (`X-Forwarded-For` yok). Express bütün istekleri Next sunucusundan geliyormuş gibi görür; giriş denemesi sınırı bu yüzden canlıda ayrı bir ön sunucu ister (Phase 9 notu).
- `proxy.ts`'in eşleştiricisi `api` ile başlayan adresleri zaten atlıyor; dil yönlendirmesi `/api/v1`'e karışmaz.
