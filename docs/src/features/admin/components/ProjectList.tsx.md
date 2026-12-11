# `src/features/admin/components/ProjectList.tsx`

> **Özet:** Projelerin sitedeki sırayla listesi. Her satırda yukarı/aşağı taşıma butonları, başlık (forma bağlantı), durum rozeti ve "son düzenleyen · ne zaman". Taşıma, yeni sırayı hemen kaydeder.

## Nasıl çalışır? (adım adım)
1. Satırdaki ↑ / ↓ tıklanınca liste **hemen** yeni sırayla çizilir (**optimistic update**: sunucunun cevabı beklenmez, arayüz anında tepki verir).
2. `reorderProjects(yeniSıra)` → `PUT /api/v1/admin/projects/order` (bütün id'ler, yeni sırayla).
3. İstek sürerken **bütün** taşıma butonları devre dışı: iki istek yarışıp sırayı karıştırmasın.
4. Başarı → `refreshSiteContent("projects")` (sitenin proje önbelleği boşalır; başarısız olursa sessizce geçilir, sıra kaydedilmiştir) → `router.refresh()` (sayfa sunucudan taze veriyle yeniden çizilir).
5. Hata → eski sıraya dönülür ve listenin üstünde "Sıra kaydedilemedi." (`role="alert"`).
6. İlk satırda ↑, son satırda ↓ devre dışı.
7. Son düzenleyen bilinmiyorsa (örnek/seed içerik) yalnızca zaman yazılır.

## Kod üzerinden açıklama
```tsx
aria-label={t("moveUp", { title })}
```
Ok işaretleri ekran okuyucu için anlamsız; her butonun adı "Görev Takibi yukarı taşı" gibi okunur.

```tsx
const focusTarget = useRef<string | null>(null);
useEffect(() => {
  if (isSaving || !focusTarget.current) return;
  buttons.current.get(focusTarget.current)?.focus();
  focusTarget.current = null;
}, [isSaving]);
```
Klavyeyle art arda taşıma: kaydetme bitince odak, taşınan projenin aynı yöndeki butonuna geri verilir (o yön artık devre dışıysa öteki yöne). İstek sürerken butonlar devre dışı olduğu için odak kaybolur; bu kod onu geri getirir. Hedef bir `ref`'te tutulur: değişmesi yeniden çizim gerektirmez.

`now` prop'u: "2 saat önce" metni sunucunun saatiyle hesaplanır; sunucu ve tarayıcı aynı metni üretir (**hydration** uyuşmazlığı olmaz).

## Kullanılan kavramlar
- **Optimistic update**, **focus management** (erişilebilirlik), **`useRef`**.

## Bağlantılı dosyalar
- `ProjectList.module.css`, `StatusBadge.tsx`, `../display.ts`, `../browserApi.ts`, `ProjectList.test.tsx`

## Next.js sayfaları saklar (React Activity)
`cacheComponents` açıkken Next.js ziyaret edilen sayfaları kapatmaz, gizler (React **`<Activity>`**); geri dönünce bileşenlerin durumu (`useState`) olduğu gibi gelir. Liste kendi kopyasını (`items`, sıralama için) tuttuğu için sayfanın gönderdiği yeni liste (yeniden ziyaret, `router.refresh()`) `useState`'e kendiliğinden yansımazdı. `projects !== shownProjects` karşılaştırması bunu yakalar ve kopyayı yeniler (React'in "prop değişince durumu ayarla" kalıbı).
