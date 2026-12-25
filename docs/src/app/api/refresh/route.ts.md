# `src/app/api/refresh/route.ts`

> **Özet:** `POST /api/refresh`: sitenin bütün içerik önbelleğini boşaltır. Yalnızca sitenin kendi başlatma betiği çağırabilir.

## Ne işe yarar?
Docker imajının içindeki sayfalar derleme günündeki içeriği taşır. Eski bir imajdan yeni konteyner açılınca (sürüm geri alma, sunucu taşıma) site bir saate kadar eski içeriği, hatta yayından kaldırılmış yazıları gösterirdi. Açılışta bu uç çağrılır ve ilk ziyaretçi güncel içeriği görür.

## Nasıl çalışır? (adım adım)
1. Anahtar yoksa ya da yanlışsa `401`.
2. Projeler, yazılar ve profil etiketleri geçersiz kılınır (`expire: 0`).
3. `204`.

## Kullanılan kavramlar
- **On-demand revalidation:** Önbelleği süresini beklemeden, istek üzerine geçersiz kılmak.

## Bağlantılı dosyalar
- `src/app/admin/site-content/route.ts`: panelin kullandığı, oturum isteyen karşılığı
- `src/lib/refresh-token.ts`: anahtar kontrolü
- `scripts/start-live.mjs`: çağıran betik

## Dikkat / sık yapılan hatalar
- `/admin` altında değil: oradaki çerezsiz istekleri `proxy.ts` giriş sayfasına yönlendirir.
