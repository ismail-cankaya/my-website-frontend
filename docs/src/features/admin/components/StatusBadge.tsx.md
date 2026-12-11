# `src/features/admin/components/StatusBadge.tsx`

> **Özet:** Durum rozeti: renkli bir nokta ve durumun adı ("Taslak", "Yayında", "Yayında · değişiklik var", "Yayından kaldırıldı").

## Ne işe yarar?
Listede ve form çubuğunda içeriğin durumunu tek bakışta gösterir. Renk tek bilgi taşıyıcısı değildir: renk körü bir kullanıcı da metni okur (**WCAG 1.4.1**, "yalnızca renkle anlatma"). Nokta `aria-hidden`: ekran okuyucu yalnızca metni okur.

## Bağlantılı dosyalar
- `StatusBadge.module.css`, `../display.ts` (`StatusKind`)
