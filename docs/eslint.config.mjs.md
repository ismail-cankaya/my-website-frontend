# `eslint.config.mjs`

> **Özet:** ESLint'in ayar dosyası. ESLint kodu çalıştırmadan okur ve hata riski taşıyan veya kurallarımıza uymayan satırları bulur.

## Ne işe yarar?
`npm run lint` ve her commit öncesi (Husky + lint-staged) çalışır. Örneğin TypeScript'te `any` kullanımını veya React'te hook'ların yanlış kullanımını yakalar. Hatalar daha tarayıcıya ulaşmadan fark edilir.

## Nasıl çalışır? (adım adım)
1. Next.js'in hazır kural setleri yüklenir: `core-web-vitals` (performans ve erişilebilirlik) ve `typescript`.
2. Bizim ek kurallarımız eklenir.
3. En sona `eslint-config-prettier` eklenir; biçim kurallarını Prettier'a bırakır.
4. `globalIgnores` ile denetlenmeyecek klasörler belirtilir (derleme çıktıları, test raporları).

## Kod üzerinden açıklama
```js
"@typescript-eslint/no-explicit-any": "error",
```
Proje kuralı: `any` yasak. `any`, TypeScript'in tip kontrolünü kapatır. Bilinmeyen veri için `unknown` kullanılıp kontrol edilir.

```js
"no-console": ["warn", { allow: ["warn", "error"] }],
```
Unutulmuş `console.log` satırlarını uyarı olarak gösterir. `console.warn` ve `console.error` serbesttir.

```js
// Turns off formatting rules that would fight with Prettier. Must stay last.
prettier,
```
ESLint ile Prettier aynı konuda (ör. noktalı virgül) farklı şey isterse sonsuz bir düzeltme döngüsü oluşur. Bu satır ESLint'in biçimle ilgili kurallarını kapatır. Dizide sonradan gelen ayar öncekini ezdiği için en sonda durmalıdır.

## Kullanılan kavramlar
- **Linter / Statik analiz:** Kodu çalıştırmadan inceleyip hata ve kötü kalıpları bulmak.
- **Flat config:** ESLint 9+ ayar biçimi; ayarlar sırayla uygulanan bir dizi nesnedir.

## Bağlantılı dosyalar
- `prettier.config.mjs`: biçim kuralları
- `package.json` → `lint-staged`: commit öncesi hangi dosyalarda çalışacağı

## Dikkat
- Yeni bir klasör derleme çıktısı üretiyorsa `globalIgnores` listesine eklenmelidir, yoksa ESLint binlerce otomatik üretilmiş satırı denetler.
