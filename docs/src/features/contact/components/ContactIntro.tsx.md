# `src/features/contact/components/ContactIntro.tsx`

> **Özet:** İletişim sayfasının başlık bölümü: etiket, iki satırlık başlık ve kısa giriş.

## Kod üzerinden açıklama
```tsx
<LineReveal lines={titleLines} className={`display ${styles.title}`} />
<FadeIn delay={500}><p className={`lead muted ${styles.lead}`}>{t("lead")}</p></FadeIn>
```
Bütün tanıtım sayfalarıyla aynı açılış: başlık satır satır yükselir, giriş metni ardından belirir. Yalnızca CSS; form JavaScript'siz de görünür ve çalışır.

## Kullanılan kavramlar
- **CSS-only animation**, **Server Component**

## Bağlantılı dosyalar
- `ContactIntro.module.css`, `src/messages/*.json` (`contact`)
