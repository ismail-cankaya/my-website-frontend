# `src/features/posts/components/PostCard.module.css`

> **Özet:** Kartın kenarlığı, zemini, üzerine gelince hafif yükselmesi ve okun kayması.

## Kod üzerinden açıklama
```css
.card { display: flex; flex-direction: column; height: 100%; }
.action { margin-top: auto; }
```
`margin-top: auto`: "Oku →" her zaman kartın en altına itilir; yan yana kartlarda özetler farklı uzunlukta olsa da bağlantılar aynı hizada kalır.

```css
.card:hover { transform: translateY(-4px); }
```
Yalnızca `transform` canlandırılır (Karar 006): tarayıcı sayfayı yeniden yerleştirmez, hareket akıcı kalır. Proje kartından daha az yükselir ve gölgesizdir; kum sayfada sade kalsın diye.

## Kullanılan kavramlar
- **Flexbox `margin-top: auto`**, **Transform animasyonu**, **Hover state**

## Bağlantılı dosyalar
- `PostCard.tsx`
