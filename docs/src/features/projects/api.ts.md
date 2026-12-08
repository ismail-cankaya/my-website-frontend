# `src/features/projects/api.ts`

> **Özet:** Proje verisine açılan tek kapı. Sayfalar ve bileşenler veriyi yalnızca buradaki fonksiyonlarla ister; verinin nereden geldiğini bilmezler.

## Ne işe yarar?
Bugün veri `mock-data.ts`'ten geliyor; Phase 7'de backend'in REST API'sinden gelecek. Değişen yalnızca bu dosyanın içi olacak. Buna **Facade Pattern** (cephe deseni) denir: karmaşık ya da değişken bir sistemin önüne basit, sabit bir arayüz koymak.

| Fonksiyon | Ne döndürür | Kim kullanır |
|---|---|---|
| `getProjects(locale)` | Bütün projeler, sırasıyla | Liste sayfası |
| `getFeaturedProjects(locale, limit = 3)` | Öne çıkanların ilk N tanesi | Ana sayfa |
| `getProject(locale, slug)` | O dildeki slug'a ait proje ya da `null` | Detay sayfası |
| `findLocalizedSlug(locale, slug)` | Başka dildeki slug'ın bu dildeki karşılığı ya da `null` | Detay sayfası (yönlendirme) |
| `getNextProject(locale, id)` | Sıradaki proje, sondan sonra baştaki | Detay sayfası |
| `getProjectSlugs(locale)` | O dilin bütün slug'ları | `generateStaticParams` |

## Nasıl çalışır? (adım adım)
1. `localize` saklanan projeyi tek dile indirir: ortak alanlar + o dilin çevirisi + iki dilin `slugs`'ı.
2. `getSortedProjects` kopyayı `order`'a göre sıralar. `[...MOCK_PROJECTS]` ile kopyalanır, çünkü `sort` diziyi yerinde değiştirir ve asıl veri bozulmamalıdır.
3. Diğer fonksiyonlar bu ikisinin üzerine kurulur.

## Kod üzerinden açıklama
```ts
export async function getProjects(locale: AppLocale): Promise<LocalizedProject[]> {
```
Fonksiyonlar bugün beklemeden cevap verse de `async`'tir. Phase 7'de içleri `fetch` olduğunda çağıranlar zaten `await` kullandığı için hiçbir şey değişmez.

```ts
const { translations, ...sharedFields } = project;
return { ...sharedFields, ...translations[locale], slugs: getSlugs(project) };
```
**Rest/spread:** `translations` ayrılır, kalan alanlar `sharedFields`'a toplanır. Sonra ortak alanlar ile o dilin çevirisi tek nesnede birleştirilir.

```ts
export async function findLocalizedSlug(locale: AppLocale, slug: string) {
  const project = MOCK_PROJECTS.find((item) =>
    LOCALES.some((anyLocale) => item.translations[anyLocale].slug === slug),
  );
```
Dil değiştirici adresteki slug'ı olduğu gibi korur: Türkçe sayfadan EN'ye basınca `/en/projects/gorev-takibi` açılır. Bu fonksiyon slug'ı **herhangi bir dilde** arar ve aynı projenin İngilizce slug'ını (`task-tracker`) döndürür. Sayfa da ziyaretçiyi doğru adrese yönlendirir.

```ts
const nextIndex = (currentIndex + 1) % projects.length;
```
`%` (mod) işlemi sondan sonra başa döndürür: 4 projede son projenin (indeks 3) sonrası `4 % 4 = 0`, yani ilk proje.

## Kullanılan kavramlar
- **Facade Pattern**
- **Immutability:** Asıl diziyi değiştirmeden kopyası üzerinde çalışmak.
- **Async/await, Promise**
- **Null object yerine `null` dönüşü:** "Bulunamadı" durumu açıkça döner, karar sayfaya bırakılır (`notFound()`).

## Bağlantılı dosyalar
- `mock-data.ts`, `types.ts`, `api.test.ts`
- `src/app/[locale]/(navy)/projects/[slug]/page.tsx`

## Dikkat
- Bir slug'ın iki dilde farklı projelere ait olması `findLocalizedSlug`'ı belirsiz yapar. Admin panelinde (Phase 6) slug'ların bütün dillerde benzersiz olması doğrulanmalıdır.
