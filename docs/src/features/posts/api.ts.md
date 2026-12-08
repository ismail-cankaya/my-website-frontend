# `src/features/posts/api.ts`

> **Özet:** Yazı verisinin tek kapısı (Facade): listeler, son yazılar, tek yazı, yanlış adres çözümü ve ilgili yazılar.

## Ne işe yarar?
Bileşenler yazıları yalnızca buradan ister; verinin nereden geldiğini bilmezler. Bugün `mock-data/`, Phase 7'de REST API. Fonksiyonlar şimdiden `async`, böylece gerçek istekler gelince çağıran kod değişmez. Yapı `features/projects/api.ts` ile aynıdır.

## Kod üzerinden açıklama
```ts
function localize(post: Post, locale: AppLocale): LocalizedPost {
  const { translations, ...sharedFields } = post;
  ...
  return { ...sharedFields, ...translation, slugs: getSlugs(post), readingMinutes: getReadingMinutes(translation.body) };
}
```
Saklanan yazıyı tek bir dile indirir. Okuma süresi burada hesaplanır, bileşenler hazır alır.

```ts
[...MOCK_POSTS].sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));
```
En yeni yazı önce. ISO tarihler (`"2026-12-04"`) yıl-ay-gün sırasında yazıldığı için düz metin olarak karşılaştırılınca doğru sıralanır. `[...]` ile kopya alınır; `sort` diziyi yerinde değiştirdiği için asıl veri bozulmaz.

```ts
export async function getPost(locale, type, slug) {
  const post = MOCK_POSTS.find((item) => item.type === type && item.translations[locale].slug === slug);
```
Yazı hem **türüyle** hem **bu dildeki slug'ıyla** aranır. Haber adresinde bir blog yazısı bulunmaz.

```ts
export async function findPostAddress(locale, slug): Promise<PostAddress | null>
```
Yanlış adresler için: slug başka dilin (`/en/blog/monolitten-...`) ya da başka türün (`/tr/blog/saha-ekibi-...`) olabilir. Bütün dillerde arar ve yazının **doğru adresini** (`{ type, slug }`) döndürür. Sayfa bu adrese yönlendirir.

```ts
export async function getAllPostSlugs(): Promise<string[]> {
  ...
  return [...new Set(slugs)];
}
```
Bütün dillerin bütün slug'ları, tekrarsız (`Set`). Makale sayfaları derlemede bunlarla üretilir; böylece yanlış adres yönlendirmeleri de derlemede hazırlanır ve gerçek 307 kodu döner.

## Kullanılan kavramlar
- **Facade Pattern**, **Contract-first**, **Immutability (kopya üzerinde sıralama)**, **Set ile tekrar ayıklama**

## Bağlantılı dosyalar
- `types.ts`, `mock-data/index.ts`, `readingTime.ts`, `articleRoute.ts`, `components/ArticlePage.tsx`
