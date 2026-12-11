# `src/features/admin/postForm.ts`

> **Özet:** Yazı formunun içeriğini değiştiren saf fonksiyon: `updatePostTranslation(content, locale, changes)` bir dilin bir ya da birkaç alanını değiştirir; başlık değiştiyse adresi de önerir.

## Nasıl çalışır?
```ts
const updated = { ...translation, ...changes };
if (changes.title !== undefined) updated.slug = suggestSlug({ … });
```
- `changes` bir **kısmi nesnedir** (`Partial<PostDraftTranslation>`): `{ title }`, `{ tags }`, `{ body }`… Form her alan için ayrı fonksiyon yazmaz.
- Adres önerisi projelerdeki kuraldır (`suggestSlug`, `draftForm.ts`): admin adresi elle değiştirene kadar başlığı izler.
- İçerik yerinde değişmez, yeni bir kopya döner (**immutable update**).

## Bağlantılı dosyalar
- `draftForm.ts`, `components/PostEditor.tsx`, `postForm.test.ts`
