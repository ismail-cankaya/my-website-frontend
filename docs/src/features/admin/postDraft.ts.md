# `src/features/admin/postDraft.ts`

> **Özet:** Yeni bir blog yazısının ya da haberin boş taslağı (`emptyPostContent(type)`): bütün anahtarlar var, hiçbir şey doldurulmamış; tür butondan gelir.

## Ne işe yarar?
"Yeni blog yazısı" (blog listesinde) ve "Yeni haber" (haber listesinde) butonları bu içerikle `POST /api/v1/admin/posts` çağırır. API'nin taslak kontrolü **gevşektir** (Phase 5b): boş metinler, `null` kapak, boş etiket listesi kabul edilir. Gövde ise her zaman geçerli bir belge olmalıdır; boş bir editörün belgesi (tek boş paragraf, `emptyPostBody`) kullanılır.

## Kod üzerinden açıklama
```ts
export function emptyPostContent(type: PostType): PostDraftContent
```
Tür taslağın içindedir ve sonradan formdan değiştirilebilir (backend: "it may change later").

Her çağrı **yeni** nesneler üretir: iki yeni yazı aynı nesneyi paylaşmaz (`projectDraft.ts` ile aynı kural).

## Phase 7b: yüklenen görseller
Yeni taslakta kapak görseli yok.

## Phase 7d–7e: kişisel site
Yeni yazının yazarı sitenin sahibi olarak gelir.

## Bağlantılı dosyalar
- `types.ts` (`PostDraftContent`), `postBody.ts` (`emptyPostBody`), `components/NewPostButton.tsx`
