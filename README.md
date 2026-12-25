# my-website-frontend

İsmail Çankaya'nın kişisel sitesinin web arayüzü. Next.js 16 (App Router) + TypeScript, iki dil (TR/EN).

Proje kuralları: `CLAUDE.md` · Mimari: `my-website-docs/architecture.md` · Kod rehberleri: [`docs/`](docs/README.md)

## Gereksinimler

- Node.js 24 (`.nvmrc`)
- npm 11

## Kurulum

```bash
npm install
cp .env.example .env.local
npx playwright install chromium   # yalnızca uçtan uca testler için
```

## Komutlar

| Komut                    | Ne yapar                                                        |
| ------------------------ | --------------------------------------------------------------- |
| `npm run dev`            | Geliştirme sunucusu: http://localhost:3000                      |
| `npm run build`          | Production derlemesi                                            |
| `npm start`              | Derlenmiş siteyi çalıştırır                                     |
| `npm run lint`           | ESLint                                                          |
| `npm run typecheck`      | TypeScript tip kontrolü                                         |
| `npm run format`         | Prettier ile biçimlendirme                                      |
| `npm test`               | Birim testleri (Vitest)                                         |
| `npm run test:e2e`       | Sitenin uçtan uca testleri, gerçek API ile (aşağıya bakın)      |
| `npm run test:e2e:admin` | Admin paneli uçtan uca testleri, gerçek API ile (aşağıya bakın) |
| `npm run docs:check`     | Her kod dosyasının rehberi var mı                               |

Commit öncesi otomatik çalışanlar (Husky): değişen dosyalarda ESLint + Prettier, ardından `docs:check`.

## Site içeriği ve API

Site projeleri, blog yazılarını, haberleri ve profili backend'in herkese açık API'sinden okur (Phase 7a); veri `features/{projects,posts,profile}/api.ts`'te, en çok bir saat önbellekte kalır.

- **Derleme ve çalıştırma API'ye ulaşabilmelidir:** `npm run build` sayfaları API'den hazırlar. Önce backend'i açın (`npm run dev`, backend reposunda), sonra derleyin. `npm run dev` de içeriği API'den okur.
- Panelde yayınlanan, kaldırılan, silinen ya da sırası değişen içerik sitede hemen görünür: panel sitenin önbelleğini boşaltır (`src/app/admin/site-content/route.ts`).
- Canlı derlemeden önce `NEXT_PUBLIC_SITE_URL` sitenin gerçek adresi olmalı: site haritası, RSS ve paylaşım kartları onu kullanır.
- Kişisel bilgiler (unvan, tanıtım, fotoğraf, CV, zaman çizelgesi, hesaplar) panelde **Hakkımda** bölümünden girilir.
- Henüz yayında içerik yoksa site yine derlenir (detay sayfaları ilk ziyarette oluşur).

## Admin paneli

Panel `/admin`'de (Türkçe, kum zemin). Giriş için backend'de bir hesap: `npm run admin:create -- --email … --name "…"` (backend reposunda).

API'ye **sitenin kendi adresinden** ulaşılır: tarayıcı `/api/v1/...` ister, Next.js bunu `API_URL`'e (varsayılan `http://localhost:4000`) iletir (`next.config.ts` → `rewrites`). Oturum çerezi bu yüzden sitenin çerezi gibi çalışır.

- Backend'in `.env`'indeki `FRONTEND_URL` siteyi açtığınız adresle **birebir** aynı olmalı (`http://localhost:3000`). Başka bir port ya da `127.0.0.1` kullanırsanız API panelden gelen yazma isteklerini `403 FORBIDDEN_ORIGIN` ile reddeder.
- `API_URL` derleme sırasında yazılır: değiştirince `npm run build`'i yeniden çalıştırın.

### Uçtan uca testler (`npm run test:e2e`, `npm run test:e2e:admin`)

İkisi de gerçek API ve ayrı bir veritabanıyla (`my_website_e2e`) çalışır; her koşu veritabanını boşaltıp örnek içerikle doldurur. Site testleri (`test:e2e`) yalnızca okur, paralel çalışır; panel testleri (`test:e2e:admin`) veritabanını değiştirir, tek tek çalışır. İkisini aynı anda çalıştırmayın (aynı API portu). Önkoşullar:

1. Backend reposu bu reponun yanında: `../my-website-backend`.
2. Orada `.env.e2e` hazır: `cp .env.e2e.example .env.e2e`.
3. PostgreSQL açık: backend'de `npm run db:up`. (Docker volume'u Phase 6'dan eskiyse veritabanını bir kez oluşturun: `docker compose exec postgres createdb -U my_website my_website_e2e`.)
4. 4100 portu ve sitenin portu boş (site testleri 3100, panel testleri 3200).

Komut iki sunucuyu sırayla kendisi açar: API (4100, `npm run e2e:serve`) ve sitenin derlenmiş hâli. Ayrıntı: `docs/playwright.config.ts.md`, `docs/playwright.admin.config.ts.md`.

## Canlı sunucu ve otomatik testler

Site canlıda Docker ile çalışır (`Dockerfile`); derleme ve yayın backend reposundaki `deploy/release.sh` ile yapılır. İşletme kılavuzu: `my-website-docs/operations.md`. Her push'ta GitHub Actions bütün kontrolleri ve uçtan uca testleri çalıştırır (`.github/workflows/ci.yml`).

## Klasör yapısı

```
src/
├─ app/[locale]/            Sayfalar. [locale] = tr | en
│  ├─ layout.tsx            Kök layout (<html>, fontlar, sağlayıcılar)
│  ├─ (navy)/               Lacivert temalı sayfalar (adrese yansımaz)
│  └─ (sand)/               Kum temalı sayfalar (yazı detayları, Phase 3)
├─ features/<özellik>/      Bir özelliğe ait bileşenler (ör. home/Hero)
├─ components/
│  ├─ ui/                   Tasarım sistemi: Button, Container, Logo
│  ├─ layout/               PageShell, SiteHeader, SiteFooter, LanguageSwitcher
│  └─ motion/               Bütün animasyonlar burada
├─ lib/
│  ├─ i18n/                 Dil ayarları, yönlendirme, navigasyon
│  └─ hooks/                Ortak React hook'ları
├─ messages/                tr.json, en.json: arayüz metinleri
├─ styles/                  tokens, themes, typography, globals, fonts
├─ config/site.ts           Marka bilgileri (tek yer)
└─ proxy.ts                 Dil yönlendirmesi
e2e/                        Playwright testleri, gerçek API ile (admin/: panel)
docs/                       Kod rehberleri
```
