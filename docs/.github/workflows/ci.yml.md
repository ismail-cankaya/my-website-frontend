# `.github/workflows/ci.yml`

> **Özet:** Her push'ta GitHub'ın çalıştırdığı kontroller.

## Ne işe yarar?
`main`, `test` ve `phase-*` dallarında çalışır. Yerelde unutulan bir hatayı birleştirmeden önce gösterir.

## Nasıl çalışır? (adım adım)
1. `quality`: biçim, lint, tip kontrolü, rehber kontrolü, birim testleri.
2. `e2e`: site ve panel testleri iki ayrı makinede, gerçek API ve veritabanıyla. Backend'in aynı adlı dalı alınır, yoksa `test`.
3. `image`: Dockerfile'ın kuralları ve API gerektirmeyen aşaması. Tam imaj API istediği için sunucuda derlenir.

## Kullanılan kavramlar
- **CI (sürekli entegrasyon):** Her değişikliğin otomatik denenmesi.
- **Matrix:** Aynı işin farklı değerlerle yan yana çalışması.
- **concurrency:** Aynı dala yeni push gelince eski koşuyu durdurur.

## Dikkat / sık yapılan hatalar
- İş akışının yetkisi yalnızca okumadır (`contents: read`); hiçbir gizli anahtar kullanmaz ve yayın yapmaz.
