# `src/features/admin/editor/testEditor.ts`

> **Özet:** Testler için gerçek bir editör: yazı uzantılarıyla kurulmuş, sayfaya bağlı olmayan bir Tiptap `Editor` (`createTestEditor`) ve onun belgesini sitenin şeklinde veren `bodyOf`.

## Neden?
Şema, komutlar ve bağlantı kuralları React olmadan da çalışır; testler arayüzü çizmeden belgeyi sınar. Görsel (`Figure`) React ile çizilir (`FigureView`); React'siz editörde çizim yapılmaz ama belge aynen çalışır.

Her test `afterEach` içinde `editor.destroy()` çağırır: editör belgeye olay dinleyicileri bağlar, açık kalmamalıdır.

## Bağlantılı dosyalar
- `extensions.ts`, `../postBody.ts`, `extensions.test.ts`, `linkCommands.test.ts`, `toolbarState.test.ts`
