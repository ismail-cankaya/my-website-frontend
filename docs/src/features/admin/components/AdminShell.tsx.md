# `src/features/admin/components/AdminShell.tsx`

> **Özet:** Panelin çerçevesi (Karar 3, A): solda sabit menü (marka, bölümler, giriş yapan admin'in adı, "Çıkış yap"), sağda çalışma alanı.

## Nasıl çalışır? (adım adım)
1. `SECTIONS` listesi menünün bölümleri: **Projeler** ve **Blog ve haberler** (Phase 6b, Karar 1: blog yazıları ve haberler tek bölümde, listede türe göre süzülür). `/admin/posts/<id>` gibi alt adresler de bölümü seçili gösterir.
2. `usePathname()` şu anki adresi verir; adres bölümün kendisi ya da altı ise (`/admin/projects/abc`) bağlantı `aria-current="page"` alır ve vurgulanır.
3. Altta admin'in adı ve `SignOutButton`.
4. En başta görünmez bir "İçeriğe geç" bağlantısı: klavyeyle gezen menüyü atlayıp doğrudan çalışma alanına geçer (odaklanınca görünür).

5. Bütün çerçeve `UnsavedChangesProvider` içindedir: menü bağlantısına tıklanınca formda kaydedilmemiş değişiklik varsa önce sorulur (`useConfirmNavigation`). Ctrl/Cmd/Shift ile tıklama (yeni sekme) olduğu gibi bırakılır.

## Kod üzerinden açıklama
```tsx
import Link from "next/link";
```
Panelde sitenin `@/lib/i18n/navigation`'ı **kullanılmaz**: o, adrese dil ekler (`/tr/admin/...`). Panel adresleri dilsizdir.

`"use client"`: `usePathname` tarayıcıda çalışan bir kancadır (hook).

## Kullanılan kavramlar
- **Skip link** (erişilebilirlik), **`aria-current`**, **Client Component**.

## Bağlantılı dosyalar
- `AdminShell.module.css`, `SignOutButton.tsx`, `src/app/admin/(panel)/layout.tsx`
