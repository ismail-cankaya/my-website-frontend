# `Dockerfile`

> **Özet:** Sitenin canlıda çalışan Docker imajının tarifi.

## Ne işe yarar?
`my-website-backend/deploy/release.sh` bununla siteyi derler. Üç aşama vardır: `build` siteyi derler, `dependencies` yalnızca çalışırken gereken paketleri kurar, son aşama ikisinin sonucunu alır.

## Nasıl çalışır? (adım adım)
1. Derleme, sayfaların içeriğini **çalışan API'den** okur; API kapalıysa durur.
2. Site adresi, API adresi ve sürüm adı dışarıdan verilir (`ARG`); biri eksikse derleme başlamaz.
3. Site `node` adlı yetkisiz kullanıcıyla çalışır.

## Kullanılan kavramlar
- **Multi-stage build:** Derleme araçlarını son imaja taşımamak.
- **Katman önbelleği:** Docker değişmeyen adımları yeniden çalıştırmaz. `RELEASE_TAG` her sürümde değiştiği için derleme adımı hep yeniden yapılır; yoksa eski içerikli derleme kullanılırdı.

## Bağlantılı dosyalar
- `scripts/start-live.mjs`: imajın çalıştırdığı komut
- `.dockerignore`: imaja girmeyen dosyalar (`.env*` dahil)
