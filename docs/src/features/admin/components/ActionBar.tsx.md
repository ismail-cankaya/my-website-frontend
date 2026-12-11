# `src/features/admin/components/ActionBar.tsx`

> **Özet:** Formun üstünde yapışık duran işlem çubuğu (proje ve yazı formlarında aynı). Solda: konum izi ("Projeler / Görev Takibi", "Blog / …", "Haberler / …"), durum rozeti, son kaydeden ve ne zaman, "Kaydedilmemiş değişiklik", son işlemin sonucu ("Kaydedildi."). Sağda: Önizle ↗, Değişiklikleri at, Yayından kaldır, Sil, Kaydet, **Yayınla**.

## Nasıl çalışır?
- "Değişiklikleri at" ve "Yayından kaldır" yalnızca anlamlıyken görünür (`getAvailableActions`, bkz. `actions.ts`).
- Bir işlem sürerken **bütün** butonlar kullanılamaz; süren işlemin butonu ne olduğunu söyler ("Yayınlanıyor…").
- Bunun için `disabled` değil **`aria-disabled`** kullanılır (`actionProps`): `disabled` bir buton odağı bırakır, klavyeyle "Kaydet"e basan kişi sayfanın başına düşerdi. `aria-disabled="true"` butonu odakta tutar, ekran okuyucu "devre dışı" der; tıklama yok sayılır (`onClick: undefined`). Uçtan uca klavye kontrolünde yakalandı.
- Görsel ağırlık: Yayınla tek dolu (birincil) buton, Kaydet çerçeveli (ikincil), diğerleri metin butonu. Sil'in rengi üzerine gelince kırmızı.
- İzin ilk adımı `section` prop'udur (`{ label, href }`): formun ait olduğu liste. Çubuk hangi içerik türünde olduğunu bilmez.
- Liste izi `useConfirmNavigation` ile gider: kaydedilmemiş değişiklik varsa önce sorar.
- Son işlemin sonucu `role="status"` bölgesinde: ekran okuyucu "Kaydedildi." der, odağı değiştirmeden.

## Kod üzerinden açıklama
```ts
function useNow(initial: string): Date {
  const [now, setNow] = useState(() => new Date(initial));
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
```
"2 saat önce" metni sunucunun saatiyle başlar (sunucu ve tarayıcı aynı metni üretir, **hydration** uyuşmazlığı olmaz), sonra tarayıcıda 30 saniyede bir güncellenir.

## Kullanılan kavramlar
- **Sticky positioning**, **live region** (`role="status"`), **interval + effect cleanup**.

## Bağlantılı dosyalar
- `ActionBar.module.css`, `StatusBadge.tsx`, `../actions.ts`, `../display.ts`, `../UnsavedChanges.tsx`, `DraftEditorFrame.tsx`, `ActionBar.test.tsx`
