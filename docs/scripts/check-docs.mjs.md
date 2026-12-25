# `scripts/check-docs.mjs`

> **Özet:** Rehberi olmayan kod dosyası var mı diye bakan küçük bir Node.js script'i. Eksik varsa listeler ve hata koduyla çıkar; bu da commit'i durdurur.

## Ne işe yarar?
Proje kuralı: her kod dosyasının `docs/` altında aynı yolda bir `.md` rehberi olmalı. İnsanlar unutur; script unutmaz. `npm run docs:check` ile ve her commit öncesi `.husky/pre-commit` ile çalışır.

## Nasıl çalışır? (adım adım)
1. `src`, `e2e`, `scripts` klasörlerindeki bütün dosyalar (alt klasörler dahil) listelenir.
2. Kökteki yapılandırma dosyaları (`next.config.ts` vb.) listeye eklenir.
3. Yalnızca kod uzantılı dosyalar tutulur (`.ts`, `.tsx`, `.css`...).
4. Her dosya için beklenen rehber yolu hesaplanır: `docs/` + dosya yolu + `.md`.
5. Rehberi olmayanlar yazdırılır ve `process.exit(1)` ile çıkılır.

## Kod üzerinden açıklama
```js
function listFilesRecursively(folder) {
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(folder, entry.name);
    return entry.isDirectory() ? listFilesRecursively(entryPath) : [entryPath];
  });
}
```
Bu bir **özyinelemeli (recursive) fonksiyon**: klasör görünce kendini o klasör için tekrar çağırır, dosya görünce dosyayı döndürür. `flatMap`, iç içe gelen listeleri tek düz liste yapar.

İlk satır bir **guard clause** (koruma koşulu): klasör yoksa hemen boş liste döner, kodun geri kalanı çalışmaz.

```js
process.exit(1);
```
Komut satırı programlarında `0` başarı, `0` dışı her değer hata demektir. Husky çıkış kodu `1` görünce commit'i iptal eder.

## Phase 9: uzantısı kod olmayan dosyalar
`EXTRA_FILES`: `Dockerfile` ve `.github/workflows/ci.yml` için de rehber istenir.

## Kullanılan kavramlar
- **Recursion (özyineleme):** Bir fonksiyonun problemi küçülterek kendini çağırması.
- **Exit code:** Programın işletim sistemine bildirdiği sonuç kodu.
- **Docs as Code:** Dokümantasyonun kodla aynı repoda ve aynı kurallarla tutulması.

## Bağlantılı dosyalar
- `.husky/pre-commit`: script'i commit öncesi çalıştırır
- `docs/README.md`: rehber kuralının açıklaması

## Dikkat
- Yeni bir kök yapılandırma dosyası eklenirse `ROOT_FILES` listesine de eklenmelidir.
- Windows'ta yollar `\` ile yazdırılır; script `path.join` kullandığı için iki sistemde de doğru çalışır.
