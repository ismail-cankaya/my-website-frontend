# `src/features/projects/api.ts`

> **Özet:** Proje verisine açılan tek kapı. Sayfalar ve bileşenler veriyi yalnızca buradaki fonksiyonlarla ister; veri backend'in herkese açık uçlarından (`GET /api/v1/projects`, `/projects/:slug`) gelir ve en çok bir saat önbellekte kalır.

## Ne işe yarar?
Phase 7a'ya kadar veri sahte bir dosyadan geliyordu; bugün API'den geliyor. Değişen yalnızca bu dosyanın içi oldu, bileşenler aynı kaldı. Buna **Facade Pattern** (cephe deseni) denir: değişken bir sistemin önüne basit, sabit bir arayüz koymak.

| Fonksiyon | Ne döndürür | Kim kullanır |
|---|---|---|
| `getProjects(locale)` | Yayındaki bütün projeler, admin'in sırasıyla | Liste sayfası, ana sayfa |
| `getFeaturedProjects(locale, limit = 3)` | Öne çıkanların ilk N tanesi | Ana sayfa |
| `getProject(locale, slug)` | Slug'a (herhangi bir dilde) ait proje, `locale` dilinde; ya da `null` | Detay sayfası |
| `getNextProject(locale, id)` | Sıradaki proje, sondan sonra baştaki | Detay sayfası |
| `getAllProjectSlugs()` | Bütün projelerin bütün dillerdeki slug'ları | `generateStaticParams` |

## Nasıl çalışır?
API'ye giden iki fonksiyon (`getProjects`, `getProject`) önbelleklidir; ötekiler onların sonucunu süzer:
```ts
export async function getProjects(locale: AppLocale): Promise<LocalizedProject[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.projects);
```
- `"use cache"`: fonksiyonun sonucu, argümanlarına göre saklanır (Next.js **Cache Components**). Sayfa derlemede hazırlanır, ziyaretçi API'yi beklemez.
- `cacheLife("hours")`: en çok bir saat sonra arka planda tazelenir.
- `cacheTag("projects")`: panelde yayınlama, yayından kaldırma, silme ya da sıralama olunca `app/admin/site-content/route.ts` bu etiketi geçersiz kılar; değişiklik bir sonraki ziyarette sitede.

```ts
  try {
    return await requestJson<LocalizedProject>(publicApiUrl(path, { locale }));
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
```
API'nin "böyle bir proje yok" cevabı (`404`, bozuk adres için `400`) `null` olur, karar sayfaya kalır (`notFound()`). Başka hatalar (API kapalı, `500`) yukarı fırlar ve hata sayfasına düşer. Hata önbellek fonksiyonunun **içinde** yakalanır: Next.js önbellek sınırından geçen hatanın tipini korumaz.

**Yanlış dildeki adres:** API slug'ı her dilde tanır. `/en/projects/gorev-takibi` istenince proje yine İngilizce gelir ama `slug`'ı `task-tracker`'dır; sayfa ikisi farklıysa doğru adrese yönlendirir. (Eski `findLocalizedSlug` bu yüzden kalktı.)

```ts
const nextIndex = (currentIndex + 1) % projects.length;
```
`%` (mod) işlemi sondan sonra başa döndürür.

## Phase 7d–7e: kişisel site
`getNextProject` tek proje varken `null` döner.

## Kullanılan kavramlar
- **Facade Pattern**, **Cache Components** (`use cache`, `cacheLife`, `cacheTag`), **on-demand revalidation** (etiketle anında tazeleme), **stale-while-revalidate**.
- **Null yerine istisna değil:** "Bulunamadı" beklenen bir durumdur, açıkça `null` döner.

## Bağlantılı dosyalar
- `types.ts`, `api.test.ts`, `src/lib/public-api.ts`, `src/lib/content-cache.ts`, `src/lib/api-client.ts`
- `src/app/[locale]/(navy)/projects/[slug]/page.tsx`, `src/app/admin/site-content/route.ts`

## Dikkat
- Derleme API'ye ulaşabilmelidir (`API_URL`): sayfalar derlemede API'den hazırlanır.
- Önbellek Next.js sunucusunun kendi önbelleğidir; birden çok sunucuyla çalışılırsa etiketlerin paylaşılması gerekir (Phase 9).
