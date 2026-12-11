# `src/features/admin/components/PostList.tsx`

> **Özet:** Bir listenin (blog ya da haberler) bir sayfası: her satırda başlık (forma bağlantı: `getPostFormPath`), durum rozeti ve son kaydeden · ne zaman.

## Nasıl çalışır?
- Başlık: Türkçe, yoksa İngilizce, yoksa "Adsız yazı" (`getDisplayTitle`).
- Durum: `getStatusKind` (Taslak, Yayında, Yayında · değişiklik var, Yayından kaldırıldı).
- Örnek (seed) içeriğin kaydedeni yoktur; o zaman yalnızca zaman yazılır.
- Sunucu bileşenidir: etkileşim yok (projelerdeki sıralama okları yazılarda yok; yazılar tarihe göre dizilir).

## Bağlantılı dosyalar
- `PostList.module.css`, `StatusBadge.tsx`, `../display.ts`, `PostsOverview.tsx`

Liste zaten tek türü gösterdiği için satırda tür yazmaz.
