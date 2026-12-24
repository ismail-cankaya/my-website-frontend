# `src/features/projects/components/ProjectCard.tsx`

> **Özet:** Bir projenin kartı: ürün çizimi, kategori, başlık, özet ve "İncele →". Kartın tamamı tek bir bağlantıdır; üzerine gelince yükselir ve görsel hafifçe yakınlaşır.

## Nasıl çalışır?
1. Proje zaten tek dile indirilmiş halde gelir (`LocalizedProject`).
2. Bağlantı adresi iç ad + slug ile verilir; `Link` dile göre tam adresi yazar.
3. "İncele" metni çeviri dosyasından gelir.

## Kod üzerinden açıklama
```tsx
<Link href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}>
```
Dinamik bir sayfaya bağlantı. next-intl `pathname`'i `routing.ts`'teki tabloda bulur (`tr: /projeler/[slug]`) ve `[slug]` yerine değeri koyar. `pathname` yanlış yazılırsa ya da `params` unutulursa TypeScript hata verir.

```tsx
const Heading = headingLevel;
<Heading className="h4">{project.title}</Heading>
```
Ana sayfada kartlar "Projeler" başlığının altında olduğu için `h3`, liste sayfasında doğrudan sayfa başlığının altında olduğu için `h2` kullanılır. Görünüm aynı kalır.

**Neden kartın tamamı bağlantı?** Tıklanabilir alan büyür (mobilde önemli) ve kart içinde tek bir bağlantı olur. Ekran okuyucu bağlantıyı kartın bütün metniyle okur.

## Phase 7b: yüklenen görseller
Yüklenen görsel varsa çizimin yerine o gösterilir. Başlık yanında yazdığı için `alt` boştur.

## Kullanılan kavramlar
- **Typed routes:** Adreslerin derlemede doğrulanması
- **Block link pattern:** Bütün kartın tek bağlantı olması
- **Dynamic heading level**

## Bağlantılı dosyalar
- `ProjectCard.module.css`, `ProjectCard.test.tsx`, `ProjectGrid.tsx`
- `src/components/ui/ProductMock.tsx`, `src/lib/i18n/navigation.ts`

## Dikkat
- Kartın içine ikinci bir bağlantı (ör. teknoloji etiketine) konmaz: bağlantı içinde bağlantı HTML'de geçersizdir.
