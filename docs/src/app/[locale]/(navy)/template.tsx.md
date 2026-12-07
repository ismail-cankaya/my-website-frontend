# `src/app/[locale]/(navy)/template.tsx`

> **Özet:** Lacivert sayfaların her açılışında içerik giriş animasyonunu (PageTransition) oynatan template dosyası.

## Ne işe yarar?
Next.js'te `template.tsx`, layout'a benzer ama **her gezinmede yeniden oluşturulur**. Bu özellik sayfa geçiş animasyonu için idealdir: yeni oluşturulan öğenin CSS animasyonu baştan oynar.

Sıralama: `layout` (kalıcı: header, footer) → `template` (her seferinde yeni) → `page` (içerik). Header sabit kalırken yalnızca içerik hareket eder.

## Kod üzerinden açıklama
```tsx
export default function NavyTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
```
Animasyon kodu burada değil, `components/motion/` içindedir. Mimari kural: animasyonlar yalnızca motion bileşenleriyle yazılır, sayfa dosyalarında elle yazılmaz.

## Kullanılan kavramlar
- **Next.js template file convention**, **Remount on navigation**

## Bağlantılı dosyalar
- `src/components/motion/PageTransition.tsx`, `layout.tsx`
