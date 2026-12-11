# `src/features/admin/components/DraftEditorFrame.tsx`

> **Özet:** Proje ve yazı formlarının ortak iskeleti: üstte eylem çubuğu, gerekirse oturum uyarısı ve hata mesajı, sayfa başlığı, "Genel" paneli, Türkçe / English sekmeleri ve seçili dilin metinleri, en altta onay ve çakışma diyalogları.

## Prop'lar
| Prop | Anlamı |
|---|---|
| `actions` | `useDraftActions`'ın döndürdüğü durum ve işlemler (yalnızca çerçevenin kullandığı kısmı: `FrameActions`). |
| `section` | Konum izinin ilk adımı: `{ label: "Projeler", href: "/admin/projects" }`. |
| `editorPath` | Formun kendi adresi; oturum bitince giriş bağlantısı buraya döner. |
| `title`, `now` | Sayfa başlığı ve "2 saat önce" için sunucunun saati. |
| `deleteDialog` | Silme sorusu: `delete` ("Proje silinsin mi?") ya da `deletePost` ("Yazı silinsin mi?"). |
| `general` | "Genel" paneli (iki dilde aynı alanlar). |
| `locale`, `onLocaleChange`, `children` | Seçili dil ve o dilin alanları. |

## Nasıl çalışır?
- Sil, Yayından kaldır ve Değişiklikleri at önce `ConfirmDialog` açar (`confirming` durumu); onaylanınca işlem çalışır. "Yayından kaldır" geri alınabilir olduğu için diyaloğu kırmızı değil (`tone="default"`).
- `useUnsavedChanges(isDirty)`: kaydedilmemiş değişiklik varken sekme kapatılırsa tarayıcı uyarır, menü bağlantıları sorar.
- Eksik alanı olan dil sekmesi kırmızı noktalıdır (`errors.invalidLocales`).
- Sekmeler WAI-ARIA tabs düzenindedir: `tabpanel` seçili sekmeye `aria-labelledby` ile bağlıdır.

## Neden ortak bir çerçeve?
Phase 6a'da bunların hepsi `ProjectEditor`'ın içindeydi. 6b'deki yazı formu aynı düzeni istedi; kopyalamak yerine iskelet ayrıldı (**composition**: değişen parçalar, yani alanlar, `general` ve `children` ile içeri verilir). İki form artık aynı davranır: biri düzeltilince öteki de düzelir.

## Kullanılan kavramlar
- **Composition** (slot prop'lar: `general`, `children`), **structural typing** (`FrameActions`), **WAI-ARIA tabs**.

## Bağlantılı dosyalar
- `ActionBar.tsx`, `LanguageTabs.tsx`, `ConfirmDialog.tsx`, `ConflictDialog.tsx`, `SessionExpiredNotice.tsx`, `ProjectEditor.tsx`, `PostEditor.tsx`, `../useDraftActions.ts`
