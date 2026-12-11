# `src/features/admin/components/LoginForm.module.css`

> **Özet:** Giriş formunun düzeni: alanlar alt alta 24px aralıkla; hata mesajı kırmızı çerçeveli bir kutu; buton tam genişlik.

## Kod üzerinden açıklama
```css
.error {
  border: 1px solid var(--color-error);
  color: var(--color-error);
}
```
Hata rengi temadan gelir (`--color-error`; kum temada koyu kırmızı). Mesaj yalnızca renkle değil metinle de anlatılır.

## Bağlantılı dosyalar
- `LoginForm.tsx`, `src/styles/themes.css`
