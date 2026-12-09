# `src/features/posts/components/PostsIntro.tsx`

> **Özet:** Blog ve haber liste sayfalarının başlık bölümü: etiket, iki satırlık büyük başlık ve kısa giriş.

## Kod üzerinden açıklama
```tsx
const t = useTranslations(`posts.${type}`);
```
Çeviri **ad alanı** (namespace) türe göre seçilir: `posts.blog.*` veya `posts.news.*`. Tek bileşen iki sayfanın başlığını çizer. next-intl bu birleşik anahtarın gerçekten var olduğunu tip düzeyinde kontrol eder.

```tsx
<LineReveal lines={titleLines} className={`display ${styles.title}`} />
```
Proje listesi ve ana sayfa ile aynı açılış hareketi: başlık satır satır, bir maskenin arkasından yükselir. Yalnızca CSS, JavaScript beklemez.

## Kullanılan kavramlar
- **Translation namespaces**, **Reusable component (props ile değişen içerik)**

## Bağlantılı dosyalar
- `PostsIntro.module.css`, `src/components/motion/LineReveal.tsx`, `src/messages/*.json` (`posts.blog`, `posts.news`)
