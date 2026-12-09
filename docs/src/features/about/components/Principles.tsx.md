# `src/features/about/components/Principles.tsx`

> **Özet:** Üç ilke yan yana: numarası, başlığı ve kısa açıklaması.

## Kod üzerinden açıklama
```tsx
const PRINCIPLES = ["question", "measure", "lasting"] as const;
```
İlkelerin **sırası** kodda, **metni** çeviri dosyasındadır. `as const` ile anahtarlar dar tipte kalır; `t(\`${principle}.title\`)` çağrısı next-intl tarafından kontrol edilebilir.

```tsx
<ol className={styles.list}> ... <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
```
- `ol` (sıralı liste): numaralar içeriğin parçasıdır, ekran okuyucu "1 / 3" diye okur.
- Görünen "01" numarası süstür (`aria-hidden`); aksi halde ekran okuyucu numarayı iki kez okurdu.
- `padStart(2, "0")`: 1 → "01".

## Kullanılan kavramlar
- **Semantic HTML: `ol`**, **`as const`**, **Content ile yapının ayrılması (i18n)**

## Bağlantılı dosyalar
- `Principles.module.css`, `src/messages/*.json` (`about.principles`)
