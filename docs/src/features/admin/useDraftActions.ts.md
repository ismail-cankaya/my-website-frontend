# `src/features/admin/useDraftActions.ts`

> **Özet:** Bir taslak formunun (proje ya da yazı) durumu ve işlemleri tek bir kancada (**custom hook**): kaydet, yayınla, yayından kaldır, değişiklikleri at, sil, önizle. Hataları forma, çakışma diyaloğuna ya da oturum mesajına yönlendirir.

## Parametreler
| Parametre | Anlamı |
|---|---|
| `item` | Sunucudan gelen taslak (`DraftItem<Content>`: durum + `content`). |
| `api` | O içerik türünün istekleri (`DraftApi`): `save`, `publish`, `unpublish`, `discard`, `remove` ve `refreshSite` (sitenin o türdeki önbelleğini boşaltır, Phase 7a). `useProjectActions.ts` ve `usePostActions.ts` bunları `browserApi.ts`'ten verir. |
| `paths` | `list` (silindikten sonra gidilen liste), `preview(id)` (önizleme adresi). |

Kanca içerik türünü bilmez; bu yüzden **generic**tir: `Content` içerik tipi, `Item` API'nin döndürdüğü taslak. Phase 6a'da yalnızca projeler için yazılmıştı (`useProjectActions`); 6b'de yazılar da aynı kurallara ihtiyaç duyunca buraya taşındı (**Strategy**: değişen kısım, yani istekler, dışarıdan verilir).

## Durum
| Değer | Anlamı |
|---|---|
| `content` | Formun şu anki içeriği (admin'in yazdıkları). |
| `saved` | Taslağın API'nin en son döndürdüğü hâli (`version` dahil). |
| `isDirty` | `content` ≠ `saved.content` → "Kaydedilmemiş değişiklik". |
| `pending` | Süren işlem; sürerken bütün butonlar devre dışı. |
| `lastDone` | Son başarılı işlem ("Kaydedildi." mesajı için). |
| `errors` | `toFormErrors(error, content)`'in sonucu (alan hataları, dil noktaları, üst mesaj); taslak, boş alanların "gerekli" diye işaretlenmesi için verilir. |
| `conflict` / `sessionExpired` | Çakışma diyaloğu / oturum mesajı açık mı. |

## Kurallar
- Her istek `saved.version`'ı gönderir. Bu arada başkası kaydettiyse API `409 EDIT_CONFLICT` döner (**optimistic locking**: kilit tutulmaz, çakışma kayıt anında yakalanır).
- **Yayınla:** form kirliyse önce kaydeder, sonra dönen sürümle yayınlar. Kayıt başarısızsa yayınlamaz.
- **Değişiklikleri at:** API taslağı yayın hâline döndürür; form da o içerikle güncellenir.
- **Sil:** başarıdan sonra listeye (`paths.list`) gider.
- **Önizle:** sekme **tıklama anında** açılır (`window.open("", "_blank")`); sonra gerekirse kaydedilir ve sekmenin adresi `paths.preview(id)` yapılır. Kayıt başarısızsa sekme kapanır. Neden: tarayıcılar yalnızca bir tıklamanın içinde açılan pencerelere izin verir; `await`'ten sonra açılan sekme açılır pencere engelleyicisine takılır.
- **Hiçbir hata formu sıfırlamaz.** `401` → oturum mesajı; `EDIT_CONFLICT` → çakışma diyaloğu; diğerleri → alan hataları ya da genel mesaj.
- **Sitenin önbelleği:** yayınla, yayından kaldır ve sil başarılı olunca `refreshSite()` çağrılır ve beklenir; "Yayınlandı." göründüğünde site değişikliği zaten gösterir. Bu istek başarısız olursa form hata göstermez (işlem kaydedildi); site en geç bir saatte kendini tazeler (`cacheLife("hours")`). Kaydet ve değişiklikleri at sitede görünen bir şeyi değiştirmez, çağırmaz.
- **Güncel hâli yükle:** `router.refresh()` sayfayı sunucudan yeniden çizer; yeni `version` ile form baştan kurulur (`key`).

## Kod üzerinden açıklama
```ts
async function run<T>(action: ActionName, task: () => Promise<T>): Promise<T | null> {
  setPending(action);
  try { return await task(); } catch (error) { fail(error); return null; } finally { setPending(null); }
}
```
Her işlem aynı kalıptan geçer: "sürüyor" işaretle, dene, hatayı tek yerde işle, işareti kaldır. `finally` hata olsa da çalışır.

```ts
tab.opener = null;
```
Açılan önizleme sekmesi panele geri erişemesin (`window.opener` bağı kesilir).

## Kullanılan kavramlar
- **Custom hook**, **generics**, **Strategy pattern**, **optimistic locking**, **popup blocker / user activation**, `try/catch/finally`.

## Bağlantılı dosyalar
- `browserApi.ts`, `formErrors.ts`, `draftForm.ts` (`isSameContent`), `useProjectActions.ts`, `usePostActions.ts`, `components/DraftEditorFrame.tsx`

`DraftActions<Content, Item>`: kancanın döndürdüğü değerin tipi (`ReturnType`), bileşenler prop olarak alırken kullanır.
