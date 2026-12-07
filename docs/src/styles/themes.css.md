# `src/styles/themes.css`

> **Özet:** Lacivert (`navy`) ve kum (`sand`) temalarını ve panel renklerini tanımlar. Aynı değişken adları (`--color-text` vb.) her temada farklı renge bağlanır.

## Ne işe yarar?
Karar 005'e göre tanıtım sayfaları lacivert, yazı sayfaları kum zeminlidir. Bir sayfanın içinde zemin değişmez; farklı tonlar yalnızca yuvarlak köşeli panel olarak gelir. Bu dosya o kuralın CSS karşılığıdır.

## Nasıl çalışır? (adım adım)
1. `PageShell` bileşeni sayfanın en dış kutusuna `data-theme="navy"` veya `"sand"` yazar.
2. `[data-theme="navy"]` seçicisi o kutuda `--color-*` değişkenlerini lacivert değerlere bağlar.
3. Kutunun içindeki her öğe bu değerleri miras alır.
4. Bir panel `class="panel-sand"` alırsa değişkenleri kendi içinde yeniden tanımlar; panelin içi açık temaya geçer, sayfa zemini değişmez.

## Kod üzerinden açıklama
```css
[data-theme="navy"],
.panel-navy {
  --color-text: var(--palette-paper);
}
```
Hem sayfa teması hem panel sınıfı aynı bloğu paylaşır. Kod tekrarı olmaz ve panel ile sayfa birebir aynı renkleri kullanır.

```css
[data-theme], .panel-navy, .panel-sand, .panel-raised {
  background-color: var(--color-background);
  color: var(--color-text);
}
```
Temayı tanımlayan öğe aynı zamanda zemini boyar. Ayrıca `background` yazmayı unutma riski yoktur.

```css
html:has([data-theme="sand"]) { background-color: var(--palette-sand-200); }
```
`:has()` bir **ebeveyn seçicisi**dir: "içinde kum temalı öğe olan html". Telefonda sayfa sonunda yukarı-aşağı esnetildiğinde (overscroll) görünen alan da sayfanın renginde olur, beyaz bir şerit çıkmaz.

## Kullanılan kavramlar
- **Theming with CSS variables:** Tema değişimi için JavaScript gerekmez; değişkenleri yeniden tanımlamak yeter.
- **Cascade & scope:** Değişkenin en yakın atadaki tanımı geçerlidir.
- **Data attributes** (`data-theme`): HTML'de durum bilgisini taşımak.

## Bağlantılı dosyalar
- `src/components/layout/PageShell.tsx`: `data-theme` yazan bileşen
- `my-website-docs/decisions/005-page-themes.md`

## Dikkat
- Yeni bir anlamsal renk eklenirse **dört blokta da** (navy, sand, raised ve gerekiyorsa yenisi) tanımlanmalıdır, yoksa bir temada renk boş kalır.
