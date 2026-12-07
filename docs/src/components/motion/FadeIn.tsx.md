# `src/components/motion/FadeIn.tsx`

> **Özet:** İçeriği sayfa açılırken bir kez, hafifçe yukarı kayarak belirtir. İstenirse belirli bir gecikmeyle başlar. Saf CSS ile çalışır.

## Ne işe yarar?
Hero'da başlık satırları açıldıktan sonra açıklama metni ve butonlar gelir (`delay={650}`). Sıralı giriş, gözün önce başlığı sonra detayı okumasını sağlar (**görsel hiyerarşi**).

## Kod üzerinden açıklama
```tsx
<div className={classNames} style={{ "--fade-delay": `${delay}ms` } as CSSProperties}>
```
Gecikme milisaniye olarak CSS değişkenine aktarılır. Animasyonun kendisi `FadeIn.module.css`'tedir. Bu, **sorumlulukların ayrılmasıdır**: TypeScript "ne zaman", CSS "nasıl" sorusuna cevap verir.

**FadeIn ile Reveal arasındaki fark:**
| | FadeIn | Reveal |
|---|---|---|
| Ne zaman | Sayfa açılınca | Öğe ekrana girince |
| Teknoloji | Saf CSS | Motion + IntersectionObserver |
| Nerede | İlk ekran (hero) | Aşağıdaki bölümler |

## Kullanılan kavramlar
- **Server Component**, **Separation of concerns**, **Visual hierarchy**

## Bağlantılı dosyalar
- `FadeIn.module.css`, `Hero.tsx`, `Reveal.tsx`
