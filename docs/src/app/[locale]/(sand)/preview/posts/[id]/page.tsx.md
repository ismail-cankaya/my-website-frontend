# `src/app/[locale]/(sand)/preview/posts/[id]/page.tsx`

> **Özet:** `/{tr|en}/preview/posts/<id>`: bir yazı taslağının önizlemesi. Sitenin kendi makale bileşenleriyle, kum zeminde, giriş yapmış admin'ler için (Phase 6b, Karar 3).

## Nasıl çalışır?
1. `proxy.ts` çerezi olmayanı giriş sayfasına gönderir; oturum geçersizse (`401`) sayfa da gönderir ve girişten sonra bu önizlemeye döner.
2. Taslak okunur (`getAdminPost`; başlık ve sayfa için bir kez, `cache`).
3. `toPreviewPost` taslağı sitenin şekline çevirir (yarım taslak sayfayı bozmaz: tarih yoksa bugün, kapak yoksa `dashboard`).
4. Sırasıyla: `PreviewBanner` (`panel="navy"`: kum sayfada lacivert şerit), `ArticleHeader`, `ArticleCover`, `ArticleBody`, `ArticleTags`.

- "İlgili yazılar" (`RelatedPosts`) ve okuma çubuğu yok: taslağın sitede bir yeri yok; önizleme yazının kendisini gösterir.
- `robots: { index: false, follow: false }`: taslak arama sonuçlarına hiç girmez.
- `instant = false`: sayfa her istekte admin için çizilir, önceden hazırlanacak bir kabuk yoktur (proje önizlemesiyle aynı).
- Dil düğmesi aynı adresin öteki dildeki hâline gider (`/en/preview/posts/<id>`); başlık ve metinler o dilden gelir.

## Bağlantılı dosyalar
- `features/admin/draftToSite.ts`, `features/admin/components/PreviewBanner.tsx`, `features/posts/components/Article*.tsx`, `src/proxy.ts`, `src/lib/i18n/routing.ts`
