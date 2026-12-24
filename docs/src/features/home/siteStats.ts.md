# `src/features/home/siteStats.ts`

> **Özet:** Ana sayfadaki rakamları yayındaki içerikten sayar.

## Ne işe yarar?
Proje, farklı teknoloji ve yazı sayısı. Elle yazılmış rakam yoktur, bu yüzden her zaman doğrudur.

## Nasıl çalışır? (adım adım)
1. Teknolojiler `Set` ile bir kez sayılır.
2. Sıfır olan rakam gösterilmez.
3. İkiden az rakam kalırsa bölüm hiç görünmez.

## Kullanılan kavramlar
- **Set:** Her değeri bir kez tutan koleksiyon.

## Bağlantılı dosyalar
- `src/features/home/components/Stats.tsx`: kullanan
