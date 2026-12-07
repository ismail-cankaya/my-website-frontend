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
export default withNextIntl(nextConfig);
```
Bu, **Decorator / Higher-Order Function** fikridir: bir fonksiyon, ayar nesnesini alır ve üzerine kendi ayarlarını ekleyip geri verir.

## Kullanılan kavramlar
- **Cache Components / Partial Prerendering (PPR):** Bir sayfanın statik ve dinamik parçalarını ayırıp statik kısmı önceden üretme.
- **Plugin (eklenti):** Bir aracın davranışını, aracın koduna dokunmadan genişletmek.
- **Higher-Order Function:** Fonksiyon alan veya fonksiyon/nesne döndüren fonksiyon.

## Bağlantılı dosyalar
- `src/lib/i18n/request.ts`: eklentinin işaret ettiği dil ayar dosyası
- `src/proxy.ts`: dil yönlendirmesini yapan dosya

## Dikkat / sık yapılan hatalar
- Cache Components açıkken `export const dynamicParams` ve `export const runtime` gibi eski sayfa ayarları kullanılamaz; derleme hata verir.
- `new Date()` veya `Math.random()` gibi her çalışmada farklı sonuç veren kodlar ya `"use cache"` ile önbelleğe alınmalı ya da açıkça dinamik yapılmalıdır. Bkz. `SiteFooter.tsx`.
