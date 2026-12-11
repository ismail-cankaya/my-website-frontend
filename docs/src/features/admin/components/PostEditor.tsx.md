# `src/features/admin/components/PostEditor.tsx`

> **Özet:** Blog yazısı / haber formu (Phase 6b): ortak iskeletin (`DraftEditorFrame`) içine yazının "Genel" panelini (tür, kapak) ve seçili dilin metinlerini ve gövdesini yerleştirir.

## Nasıl çalışır?
1. Durum ve istekler `usePostActions`'ta (kaydet, yayınla, önizle, yayından kaldır, değişiklikleri at, sil).
2. "Genel" alanları `changeGeneral`, dil alanları `changeTranslation` ile değişir (`updatePostTranslation`: başlık adresi önerir).
3. Konum izi yazının **kaydedilmiş** türünün listesi: "Blog / <başlık>" ya da "Haberler / <başlık>" (tür kutusu değişse de kaydedilene kadar yazı eski listededir). Genel paneline salt okunur yayın tarihi `saved.publishedAt`'tan gelir; silme sorusu "Yazı silinsin mi?" (`deleteDialog="deletePost"`).
4. `key={locale}`: her dil kendi alanlarını ve kendi editörünü (ve geri al geçmişini) alır; öteki dilde yazılanlar formun içeriğinde durur.

Dıştaki `PostEditor`, formu `key={useRouter().bfcacheId}` ile çizer: yeni bir ziyarette form kayıtlı taslakla baştan başlar, geri/ileri tuşunda yazılanlar korunur (`ProjectEditor` ile aynı kural).

## Kullanılan kavramlar
- **Composition**, **functional state update**, **`key` ile yeniden kurma**.

## Bağlantılı dosyalar
- `DraftEditorFrame.tsx`, `PostGeneralFields.tsx`, `PostTranslationFields.tsx`, `../postForm.ts`, `../usePostActions.ts`, `PostEditor.test.tsx`
