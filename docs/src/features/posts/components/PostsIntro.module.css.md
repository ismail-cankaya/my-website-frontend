# `src/features/posts/components/PostsIntro.module.css`

> **Özet:** Liste başlığı bölümünün boşlukları; proje listesi başlığıyla aynı ölçüler.

## Kod üzerinden açıklama
```css
.intro { padding-top: calc(var(--header-height) + var(--space-9)); padding-bottom: var(--space-8); }
```
Sabit site başlığının yüksekliği + 96px üst boşluk. `ProjectsIntro`, `AboutIntro` ve `ContactIntro` ile aynı ölçüler kullanılır; bütün tanıtım sayfaları aynı yerden başlar.

## Kullanılan kavramlar
- **`calc()`**, **Tutarlı sayfa ritmi**

## Bağlantılı dosyalar
- `PostsIntro.tsx`
