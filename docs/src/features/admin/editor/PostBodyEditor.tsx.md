# `src/features/admin/editor/PostBodyEditor.tsx`

> **Özet:** Yazının gövdesi için Tiptap editörü: etiket, araç çubuğu, gerekince bağlantı formu, yazma alanı ve hata. Her değişikliği sitenin şeklinde bildirir (`onChange(toPostBody(...))`).

## Nasıl çalışır?
1. `useEditor` editörü yazı uzantılarıyla (`createPostExtensions`) ve formdaki gövdeyle kurar.
2. `immediatelyRender: false`: Next.js sayfayı önce sunucuda çizer; editör tarayıcıda başlar (aksi hâlde sunucu ile tarayıcının HTML'i uyuşmazdı).
3. Her değişiklikte (`onUpdate`) belge normalleştirilir ve forma bildirilir. Bildirilen son gövde `lastReported`'ta tutulur.
4. Form gövdeyi kendisi değiştirirse ("Değişiklikleri at" yayındaki metni getirir), `value` son bildirilenden farklıdır; editöre yeni belge verilir (`setContent`, `emitUpdate: false`: bu bir kullanıcı değişikliği değil, geri bildirilmez).

## Erişilebilirlik
- Yazma alanı `role="textbox"`, `aria-multiline="true"`, adı etiketten (`aria-labelledby`). `lang` sekmenin dili: ekran okuyucu İngilizce metni İngilizce okur.
- Hata varsa `aria-invalid="true"` ve `aria-describedby` hata metnine bağlanır. Yazma alanı React'in dışında (Tiptap çizer), bu yüzden özellikler `editor.setOptions` ile verilir.
- Çerçeve odaktayken koyulaşır (`:focus-within`).

## Kullanılan kavramlar
- **Controlled / uncontrolled sınırı:** editör kendi belgesini tutar; form "doğruluk kaynağı"dır, ikisi `onChange` ve `setContent` ile eşitlenir.
- **Ref** (`useRef`): değişince yeniden çizim gerektirmeyen değer.
- **Hydration**.

## Bağlantılı dosyalar
- `extensions.ts`, `EditorToolbar.tsx`, `LinkForm.tsx`, `linkCommands.ts`, `../postBody.ts`, `../components/PostTranslationFields.tsx`, `PostBodyEditor.test.tsx`
