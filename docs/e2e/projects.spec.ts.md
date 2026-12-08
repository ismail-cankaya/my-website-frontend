# `e2e/projects.spec.ts`

> **Özet:** Proje sayfalarının bütün yolculuğunu test eder: liste → detay → sonraki proje, dil değiştirince doğru adres, yönlendirmenin gerçek durum kodu, dile göre adresler, arama motoru etiketleri ve bilinmeyen proje.

## Ne test ediliyor?
| Test | Beklenen |
|---|---|
| Liste → detay → sonraki | 4 kart; tıklayınca `/tr/projeler/gorev-takibi`, sonra `/tr/projeler/saha-ekibi` |
| Dil değişimi | Türkçe proje sayfasında "English" → `/en/projects/task-tracker`, başlık "Task Tracker" |
| Yanlış dildeki slug | `/en/projects/gorev-takibi` → **HTTP 307**, `location` doğru adres |
| Dile göre adres | `/tr/projects` → `/tr/projeler` |
| hreflang / canonical | `<link>` etiketleri iki dilin doğru slug'larını gösterir |
| Bilinmeyen proje | 404 sayfası görünür ve `noindex` etiketi vardır |

## Kod üzerinden açıklama
```ts
const response = await request.get("/en/projects/gorev-takibi", { maxRedirects: 0 });
expect(response.status()).toBe(307);
```
`request` tarayıcı açmadan doğrudan HTTP isteği atar. `maxRedirects: 0` yönlendirmeyi takip etmez; böylece cevabın kendisi (307 ve `location` başlığı) incelenir. Bu test, yönlendirmenin derleme sırasında hazırlandığını (gerçek durum kodu) korur.

```ts
await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
```
Bilinmeyen proje adresi Cache Components yüzünden `200` ile döner (bkz. `projects/[slug]/page.tsx.md`). Test, en azından arama motorlarından gizlendiğini garanti eder.

## Kullanılan kavramlar
- **E2E test, API request testing, HTTP status codes, SEO meta tags**

## Bağlantılı dosyalar
- `src/app/[locale]/(navy)/projects/*`, `src/features/projects/*`
- `src/lib/i18n/routing.ts`, `src/proxy.ts`, `src/components/layout/LanguageSwitcher.tsx`
