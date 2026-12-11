# `src/features/admin/components/ProjectList.test.tsx`

> **Özet:** Sıralamanın davranış testleri: sınırlarda butonlar devre dışı, taşıma yeni sırayı kaydeder, kaydederken bütün butonlar devre dışı, hata olursa eski sıraya dönülür ve mesaj çıkar.

## Nasıl çalışır?
Çeviri taklidi `t("moveUp", { title: "Alfa" })` için `"moveUp:Alfa"` döndürür; butonlar bu adla bulunur. `reorderProjects` taklit edilir.

| Test | Beklenen |
|---|---|
| ilk/son | "Alfa yukarı" ve "Gama aşağı" devre dışı |
| "Alfa aşağı" | `reorderProjects(["b", "a", "c"])`, satırlar Beta-Alfa-Gama, `router.refresh()` |
| bitmeyen istek | bütün butonlar devre dışı |
| istek hata verir | `role="alert"` "orderFailed", satırlar eski sırada |
| sayfa yeni liste gönderir (`rerender`) | yeni liste görünür |

Sıralama sonrası sitenin proje önbelleği tazelenir (`refreshSiteContent("projects")`); tazeleme başarısız olsa da yeni sıra kalır ve hata görünmez.

## Bağlantılı dosyalar
- `ProjectList.tsx`
