# `src/features/profile/profileView.ts`

> **Özet:** Profilin sitede nasıl görüneceğine dair küçük kurallar.

## Ne işe yarar?
Saf fonksiyonlardır, ekrandan bağımsız test edilir.

## Nasıl çalışır? (adım adım)
1. `getSocialLinks`: yalnızca dolu hesaplar.
2. `getParagraphs`: tanıtımı boş satırlardan böler.
3. `formatYears`: "2021 — 2024", "2024" ya da "2023 — devam ediyor".
4. `groupTimeline`: kayıtları türe göre toplar, boş türü atar.
