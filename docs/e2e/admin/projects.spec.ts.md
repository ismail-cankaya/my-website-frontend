# `e2e/admin/projects.spec.ts`

> **Özet:** Bir projenin bütün yaşamı tek testte: boş taslak → kaydet → eksiklerle yayınla denemesi → tamamla → yayınla (herkese açık API'de görünür) → listede sırayı değiştir (yenileyince kalıcı) → yayından kaldır (API'de 404) → sil.

## Adımlar
1. "Yeni proje", TR başlık "E2E Projesi" → adres `e2e-projesi` önerilir → Kaydet → "Kaydedildi."
2. Yayınla → üstte "Yayınlamak için eksikleri tamamlayın.", English sekmesi "eksik alan var", Kategori alanının açıklaması "Yayınlamak için gerekli."
3. Yıl, görsel ve iki dilin bütün metinleri doldurulur → Yayınla → "Yayınlandı.", rozet "Yayında"; `GET /api/v1/projects/e2e-projesi?locale=tr` → 200.
4. Listede proje bir yukarı taşınır; kayıt bitince (butonlar yeniden açılınca) sayfa yenilenir, sıra aynı kalır. Sıra **göreli** karşılaştırılır (`positionOf`): önceki testlerin taslakları da listede olabilir.
5. Yayından kaldır (diyalogda onay) → API 404. Sil (onay) → listede yok.

`filter({ visible: true })`: Next.js önceki sayfayı (listeyi, rozetleriyle) DOM'da gizli tutar; yalnızca görünen rozet sayılır.

Herkese açık API `request` ile doğrudan sorulur: panelin "yayınlandı" demesi değil, sitenin gerçekten gördüğü sınanır.

## Sitede (Phase 7a)
Yayından sonra yeni bir sekmede `/tr/projeler` listesinde proje ve `/tr/projeler/e2e-projesi` sayfası görünür; yayından kaldırınca listeden çıkar. Panel yayından sonra sitenin önbelleğini boşalttığı (`refreshSiteContent`) için beklemeye gerek yoktur.

## Phase 7b: yüklenen görseller
Görsel yükleme akışı: yükle, kaydet, yenile, dosyanın API’den gerçekten geldiğini denetle.

## Bağlantılı dosyalar
- `signIn.ts`, `src/features/admin/useProjectActions.ts`, `src/features/admin/components/ProjectList.tsx`
