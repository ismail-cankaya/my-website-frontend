# `src/app/[locale]/(navy)/projects/[slug]/page.tsx`

> **Özet:** Tek bir projenin sayfası: `/tr/projeler/gorev-takibi`, `/en/projects/task-tracker`. Bütün projelerin sayfaları derleme sırasında hazırlanır. Yanlış dildeki slug doğru adrese yönlendirilir, bilinmeyen slug 404 gösterir.

## Ne işe yarar?
`[slug]` bir **dynamic segment**'tir: tek dosya, adresteki değere göre her proje için ayrı sayfa üretir.

## Nasıl çalışır? (adım adım)
1. **Derleme:** `generateStaticParams` her iki dil klasörü için bütün slug'ları verir. Next.js her biri için HTML üretir.
2. **İstek:** Adresteki slug `params`'tan okunur, `getProject(locale, slug)` ile proje aranır.
3. Bulunursa sayfa çizilir: başlık, görsel, hikâye, sonuçlar, sonraki proje.
4. Bulunamazsa `findLocalizedSlug` bakar: bu slug başka bir dilde var mı?
   - Varsa → aynı projenin bu dildeki adresine **redirect** (307).
   - Yoksa → `notFound()`: `(navy)/not-found.tsx` gösterilir.

### Dil değiştirince ne olur?
`/tr/projeler/gorev-takibi` sayfasında EN'ye basılır. Dil değiştirici slug'ı olduğu gibi korur → `/en/projects/gorev-takibi`. Bu adres İngilizcede yoktur; 4. adım devreye girer ve ziyaretçi `/en/projects/task-tracker`'a yönlendirilir.

## Kod üzerinden açıklama
```ts
export async function generateStaticParams() {
  const slugsPerLocale = await Promise.all(LOCALES.map((locale) => getProjectSlugs(locale)));
  const uniqueSlugs = new Set(slugsPerLocale.flat());
  return [...uniqueSlugs].map((slug) => ({ slug }));
}
```
Her dilde **bütün dillerin** slug'ları hazırlanır. `/en/projects/gorev-takibi` de derlemede üretilir, ama sonucu yalnızca bir yönlendirmedir. Neden? Next.js 16'nın **Cache Components** düzeninde istek anında verilen kararlar, çoktan başlamış bir `200` cevabının içinde akış (streaming) olarak gönderilir. Derleme sırasında verilen yönlendirme ise gerçek bir HTTP `307` olarak kaydedilir. `Set` aynı slug'ın iki dilde tekrarını önler.

```ts
export const instant = false;
```
**Instant navigation** (Next.js 16.3): Normalde site içi geçişlerde sayfanın ortak bir iskeleti (App Shell) önceden indirilip anında gösterilir. Bu sayfanın her parçası slug'a bağlı, ortak bir iskelet yok. `false` sayfanın geçişte kendi hazır HTML'ini beklemesine izin verir. Sayfalar zaten derlemede üretildiği için bekleme kısadır.

```ts
if (localizedSlug) {
  redirect({ href: { pathname: "/projects/[slug]", params: { slug: localizedSlug } }, locale });
}
notFound();
```
`redirect` ve `notFound` fonksiyonları **hata fırlatarak** çalışır (dönüş tipleri `never`): çağrıldıkları satırdan sonrası çalışmaz. Bu yüzden `else` gerekmez.

```ts
alternates: buildAlternates(locale, (language) => ({
  pathname: "/projects/[slug]",
  params: { slug: project.slugs[language] },
})),
```
hreflang bağlantılarında her dil **kendi** slug'ını kullanır; arama motoru iki adresin aynı proje olduğunu öğrenir.

## Kullanılan kavramlar
- **Dynamic routes, generateStaticParams, Static Site Generation (SSG)**
- **Cache Components / Partial Prerendering, Streaming, HTTP status codes**
- **Instant navigation, App Shell**
- **Canonical redirect:** Aynı içeriğe giden ikinci adresi asıl adrese yönlendirmek.

## Bağlantılı dosyalar
- `src/features/projects/api.ts`, `src/features/projects/components/*`
- `src/app/[locale]/(navy)/not-found.tsx`, `src/lib/i18n/alternates.ts`
- `e2e/projects.spec.ts`

## Dikkat
- **Bilinmeyen slug (ör. `/tr/projeler/olmayan`) HTTP `200` ile döner**, içerik 404 sayfasıdır ve `<meta name="robots" content="noindex">` eklenir. Bu, Next.js 16 Cache Components'in belgelenmiş davranışıdır (`node_modules/next/dist/docs/.../loading.md#status-codes`). Arama motoru sayfayı dizine almaz. Gerçek `404` durum kodu gerekirse kontrol proxy'ye taşınmalıdır; Phase 7'de (gerçek API) değerlendirilecek.
- Yeni proje eklenince sayfa yeniden derlenene kadar o proje istek anında üretilir (çalışır, ama ilk açılış biraz yavaş olur).
