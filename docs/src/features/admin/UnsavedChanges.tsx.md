# `src/features/admin/UnsavedChanges.tsx`

> **Özet:** Admin'in yazdıklarını yanlışlıkla kaybetmesini önler. Sekmeyi kapatırken ya da sayfayı yenilerken tarayıcının kendi "Siteden ayrılınsın mı?" uyarısı çıkar. Panel içi bir bağlantıda (menü, "Projeler" izi) bizim diyaloğumuz açılır.

## Parçalar
| Parça | Ne yapar |
|---|---|
| `UnsavedChangesProvider` | Bağlam (**React Context**): "formda kaydedilmemiş değişiklik var mı?" bilgisini tutar, onay diyaloğunu çizer. `AdminShell` içinde. |
| `useUnsavedChanges(isDirty)` | Editör kirlilik durumunu bildirir; kirliyken `beforeunload` dinleyicisi ekler. |
| `useConfirmNavigation()` | `(href) => void`: kirliyse diyaloğu açar, onaylanırsa `router.push(href)`; değilse doğrudan gider. Sağlayıcı yoksa doğrudan gider. |

## Kod üzerinden açıklama
```ts
function warn(event: BeforeUnloadEvent) {
  event.preventDefault();
}
window.addEventListener("beforeunload", warn);
```
**`beforeunload`**: sayfa kapanmadan/yenilenmeden hemen önce gelen olay. `preventDefault()` tarayıcıya "uyar" der; metni tarayıcı kendisi yazar (güvenlik gereği sayfa metni değiştiremez). Dinleyici yalnızca form kirliyken eklenir.

```ts
return () => setDirty?.(false);
```
Editör sayfadan çıkınca (unmount) bayrak temizlenir; başka bir sayfada yanlış uyarı çıkmaz.

Tarayıcının geri tuşu bu kapsamda değil (Next.js istemci gezintisi onu yakalamaya izin vermiyor); menü ve iz bağlantıları ile sekme kapatma korunur.

## Kullanılan kavramlar
- **React Context**, **custom hook**, **`beforeunload`**, **effect cleanup**.

## Bağlantılı dosyalar
- `components/ConfirmDialog.tsx`, `components/AdminShell.tsx`, `components/ActionBar.tsx`, `components/ProjectEditor.tsx`, `UnsavedChanges.test.tsx`
