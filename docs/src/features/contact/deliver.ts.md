# `src/features/contact/deliver.ts`

> **Özet:** Geçerli bir mesajın gideceği yer. Phase 7c'ye kadar mesaj kabul edilir ama hiçbir yere gönderilmez.

## Ne işe yarar?
Karar 2-A'nın "sahte gönderim" kısmıdır. Formun bütün akışı (doğrulama, hata, başarı, JavaScript'siz gönderim) bugünden kurulup test edilebilir. Phase 7c'de yalnızca bu fonksiyonun içi değişir (backend'e `POST /api/v1/contact`); form, action ve testler aynı kalır. Bu bir **seam** (dikiş yeri): davranışın değiştirileceği tek nokta.

## Kod üzerinden açıklama
```ts
export async function deliverContactMessage(message: ContactMessage): Promise<void> {
  void message;
}
```
- Fonksiyon şimdiden `async`: gerçek gönderim bir ağ isteği olacak, çağıran kod `await` ile beklemeye hazır.
- `void message`: parametre bilerek kullanılmıyor; lint uyarısı vermesin diye "kullanıldı" sayılır.
- Mesaj konsola yazılmaz: içinde kişisel bilgi (ad, e-posta) var; sunucu kayıtlarına düşmemeli. Konsol yazımı ayrıca lint kuralıyla (`no-console`) da sınırlı.

## Kullanılan kavramlar
- **Seam (değişim noktası)**, **Stub (yer tutucu uygulama)**, **Kişisel verinin loglanmaması (privacy)**

## Bağlantılı dosyalar
- `actions.ts`, `actions.test.ts` (bu fonksiyonu mock'lar)
