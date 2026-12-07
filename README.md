# my-website-frontend

Kurumsal sitenin web arayüzü. Next.js 16 (App Router) + TypeScript, iki dil (TR/EN).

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

| Komut                | Ne yapar                                         |
| -------------------- | ------------------------------------------------ |
| `npm run dev`        | Geliştirme sunucusu: http://localhost:3000       |
| `npm run build`      | Production derlemesi                             |
| `npm start`          | Derlenmiş siteyi çalıştırır                      |
| `npm run lint`       | ESLint                                           |
| `npm run typecheck`  | TypeScript tip kontrolü                          |
| `npm run format`     | Prettier ile biçimlendirme                       |
| `npm test`           | Birim testleri (Vitest)                          |
| `npm run test:e2e`   | Uçtan uca testler (Playwright, masaüstü + mobil) |
| `npm run docs:check` | Her kod dosyasının rehberi var mı                |

Commit öncesi otomatik çalışanlar (Husky): değişen dosyalarda ESLint + Prettier, ardından `docs:check`.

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
e2e/                        Playwright testleri
docs/                       Kod rehberleri
```
