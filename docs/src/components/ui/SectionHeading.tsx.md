# `src/components/ui/SectionHeading.tsx`

> **Özet:** Bir bölümü açan başlık bloğu: küçük üst etiket, büyük başlık, isteğe bağlı giriş metni ve sağda bir bağlantı.

## Ne işe yarar?
Ana sayfada ve proje sayfasında her bölüm aynı başlık düzenini kullanır. Tek bileşen, boşlukların ve hizanın her yerde aynı kalmasını sağlar.

## Kod üzerinden açıklama
```tsx
const Title = level;
<Title className={`h2 ${styles.title}`}>{title}</Title>
```
**Dinamik etiket:** `level` `"h1"` ya da `"h2"` olabilir; görünüm (`h2` sınıfı) değişmez. HTML başlık seviyesi sayfanın ana hattına göre seçilir, görünüme göre değil. Ekran okuyucu kullanıcıları sayfada başlıklar arasında gezinir; seviye atlamamak önemlidir.

```tsx
{eyebrow && <p className="eyebrow">{eyebrow}</p>}
```
**Conditional rendering:** Değer yoksa element hiç üretilmez.

## Kullanılan kavramlar
- **Semantic HTML / heading hierarchy**
- **Conditional rendering**

## Bağlantılı dosyalar
- `SectionHeading.module.css`
- `Showcase.tsx`, `Story.tsx`, `FeaturedProjects.tsx`, `ProjectStory.tsx`, `ProjectResults.tsx`
