# Bant hızı zorluk eğrisinde (10 Aralık 2026)

Kemal'in kararı (10 Aralık): "Hız da zorluğa girsin. Bölüm bölüm bant hızını zorluk eğrisine göre ayarla (kolay
bölümlerde hızlı, zorlaştıkça yavaş gibi)." Önceki ölçüm: `docs/denemeler/bant-hizi-2026-12-10.md` (bant
hızlandıkça bölüm kolaylaşıyor; müşterinin sabrı saniyeyle, bandın yolu turla sayılıyor).

**Oyunda değişen:** bandın hızı artık bölüme göre. Sayılar ayar dosyasında tek yerde (`bolumler.bantHizi`), hepsi
**DENEME**. Aşağıdaki sayılar bilgisayarda oto-oyuncunun (bot) oynadığı oyunlardan sayıldı; uydurma değil, ama bot kaba:
sayılar yönü gösterir, gerçek oyuncunun yaşayacağı zorluğun ölçüsü değildir. **Gerçek telefonda denenmedi.**

## Seçilen eğri

| Bölüm | 1 | 150 | 270 | 390 | 510 | 600 | Sürekli Mod |
|---|---|---|---|---|---|---|---|
| Bant hızı (bugünkünün katı) | %120 | %110 | %100 | %98 | %96 | %95 | %95 |
| Bir tur (sn; bugün 12) | 10 | 10,9 | 12 | 12,2 | 12,5 | 12,6 | 12,6 |

- Noktaların arası düz çizgiyle geçer: iki komşu bölüm arasındaki fark binde birden azdır; bölümden bölüme sıçrama yok.
- Neden zorluk eğrisine göre bu noktalar: oyunun zorluk dilimleri (sabır 151, 271, 391, 511'de kısalır; yeni öğeler
  aynı dilimlerde sıklaşır; 391'den sonra lokasyon dalgası). Bant 1–150'de en hızlı, 270'e kadar bugünkü hıza iner,
  oradan 600'e çok yavaş %95'e iner.
- 10'luk dalganın zor, rahat ve çok zor bölümlerine ayrıca hız farkı **konmadı**: konsaydı bölümden bölüme sıçrama olurdu.
- **Sürekli Mod:** son bölümün hızı (%95). Sürekli Mod numaralı bölümlerin en üst zorluğunu alıyor, sabrı da son
  dilimden; bant da öyle.
- **Günlük Bölüm, etkinlik bölümleri ve 0. bölüm (öğretici):** dokunulmadı, bugünkü hız (%100). Sabırları da ilk dilimden
  (90 sn), zorlukları sabit.
- **Turla sayılanlar bozulmadı:** erime ("1 tur", "2 tur"), yarım puan, çabuk bozulan top, kilitli bant yerinin açılışı ve
  bandın yön değiştirmesi eskisi gibi turla sayılır. Hızlı bantta hepsi saniye olarak biraz daha çabuk, yavaş bantta biraz
  daha geç gelir; turla oranları aynı.
- Oyunda ölçüldü (bilgisayarda, bot olmadan, 2 sn bant izlenerek): bölüm 1'de tur 10,0 sn, 150'de 10,9, 270'te yaklaşık
  12, 400'de 12,2, 598'de 12,6.

## Nasıl ölçüldü

- Betik: `araclar/bant-hizi-denemesi.mjs` (#104'teki betik; şimdi bir eğriyi de deneyebiliyor). Her ayar için oyunun ayrı
  bir kopyasını derler; derlerken yalnız bant hızı noktalarını değiştirir (dosyaya yazmaz).
- Bot, bölümler ve tohumlar #104'teki gibi: 30 bölüm (erken 12, 26 … 138; orta 160, 184 … 376; geç 400, 422 … 598),
  her biri 3 kez, aynı bölümün aynı denemesi her ayarda aynı rastgelelikle. Ayar başına 90 oyun; dört ayar, 360 oyun.
  Altısı çok zor bölüm (40, 110, 160, 280, 400, 510).
- Ayarlar (hepsi DENEME): bugünkü sabit hız; eğri 1 (Kems'in örneği: 1: %120, 150: %110, 390: %100, 600: %90);
  eğri 2 (seçilen; yukarıda); eğri 3 (daha hafif: 1: %115, 150: %105, 390: %100, 600: %95).
- Ham sonuç: `docs/denemeler/bant-hizi-zorluk-2026-12-10.json`.

## Önce / sonra

Kazanma (bot) · ortalama kaçan müşteri · kazanılan bölümün ortalama süresi (sn):

| Ayar | Toplam | Erken (1–150) | Orta (151–390) | Geç (391–600) | Çok zor | Yıldız 1 / 2 / 3 |
|---|---|---|---|---|---|---|
| **Bugün, sabit %100** | 66 / 90 | 28 / 30 · 1,1 · 141 | 23 / 30 · 1,5 · 138 | 15 / 30 · 1,8 · 117 | 8 / 18 | 1 / 43 / 22 |
| Eğri 1 (%120 → %90) | 65 / 90 | 28 / 30 · 0,8 · 123 | 25 / 30 · 1,3 · 143 | 12 / 30 · 1,9 · 113 | 8 / 18 | 0 / 48 / 17 |
| **Eğri 2 (seçilen, %120 → %95)** | **66 / 90** | **29 / 30 · 0,7 · 124** | **25 / 30 · 1,5 · 137** | **12 / 30 · 2,1 · 120** | **9 / 18** | **1 / 37 / 28** |
| Eğri 3 (%115 → %95) | 63 / 90 | 25 / 30 · 0,9 · 125 | 24 / 30 · 1,4 · 138 | 14 / 30 · 2,0 · 118 | 6 / 18 | 0 / 47 / 16 |

Kaybın nedeni (müşteriler gitti / top kalmadı): bugün 20 / 4 · eğri 1 22 / 3 · eğri 2 21 / 3 · eğri 3 23 / 4.
Eriyen top (oyun başına ort.): bugün 8,2 · eğri 1 8,1 · eğri 2 7,8 · eğri 3 8,0.

Bölüm sırasıyla 5'li gruplar (her grup 5 bölüm × 3 = 15 oyun):

| Ayar | 12–68 | 82–138 | 160–256 | 280–376 | 400–488 | 510–598 |
|---|---|---|---|---|---|---|
| Bugün | 15 | 13 | 14 | 9 | 10 | 5 |
| Eğri 1 | 15 | 13 | 14 | 11 | 9 | 3 |
| Eğri 2 (seçilen) | 15 | 14 | 15 | 10 | 9 | 3 |
| Eğri 3 | 15 | 10 | 14 | 10 | 9 | 5 |

Aynı oyunun (aynı bölüm, aynı tohum) bugünkü sabit hızla karşılaştırması: eğri 1'de bugün kaybedilip kazanılan 6,
kazanılıp kaybedilen 7; eğri 2'de 4 / 4; eğri 3'te 5 / 8.

## Yorum

**Önce bir uyarı: ölçümün oynaması büyük.** Bugünkü sabit hız #104'te 61 / 90 (erken 26, orta 22, geç 13) çıkmıştı; bu
ölçümde aynı ayar, aynı bölüm ve tohumlarla 66 / 90 (28, 23, 15). 90 oyunun 17'sinin sonucu iki ölçüm arasında değişti
(tarayıcıdaki zamanlama birebir tekrarlanmıyor). Yani bir dilimde 2–3 oyunluk fark gürültü içinde. Eğri 3'ün erken dilimi
(25 / 30, bant daha hızlıyken bugünden düşük) bunun örneği.

Bu gürültünün üstünde kalanlar:

1. **Erken dilim belirgin rahatladı:** kaçan müşteri 1,1 → 0,7, kazanılan bölüm 141 → 124 sn (üç eğride de aynı yön).
   Kazanma zaten tavanda (28–29 / 30).
2. **Geç dilim biraz zorlaştı:** kaçan müşteri 1,8 → 2,1, 510–598 grubu 5 → 3 / 15 (eğri 1 ve 2). Kazanma 15 → 12 / 30;
   #104'teki bugünkü değer (13) ve %90 sabit hız (11) ile aynı bölgede.
3. **Eğri daha düzgün:** kaçan müşteri bugün 1,1 / 1,5 / 1,8, eğri 2'de 0,7 / 1,5 / 2,1. Zorluk bölüm numarasıyla daha belirgin
   artıyor; orta dilim yerinde kaldı.
4. **Toplam aynı** (66 / 90): oyun genel olarak kolaylaşmadı ya da zorlaşmadı; zorluk baştan alınıp sona kondu.

**Neden eğri 2:** eğri 1 (%90'a iner) ile eğri 2 (%95'e iner) geç dilimde aynı sonucu verdi (12 / 30, son grup 3 / 15);
%90'ın ölçülebilir bir ek zorluğu yok, ama yavaş bant gerçek oyuncuya ağır (beklemek) gelebilir. Eğri 2 bu yüzden
daha yumuşak biter. 270'te bugünkü hıza inmesi orta dilimi bugünkü yerinde tutuyor (eğri 1'de orta biraz kolaylaştı:
kaçan 1,3). Eğri 3 (erken %115) erken dilimde fark yaratmadı.

**Saçma kolay / zor var mı:** erken dilimde bot neredeyse her oyunu kazanıyor (29 / 30), ama bugün de 26–28 / 30; ilk
lokasyonlar zaten öğrenme yeri. Geç dilimde bot oyunların %40'ını kazanıyor; 511–600'ün son grubu en zor yer (3 / 15).
Bot yardımcı kullanmıyor, galibiyet serisi yok; gerçek oyuncu için ilk bakılacak yer burası. Telefonda ağır gelirse ilk
ayarlanacak sayı son noktanın katı (0,95 → 1), sonra 511 dilimindeki sabır.

Sınırlar: bot insandan hızlı ve kaba dokunur (her hızda 0,7 sn); hızlı bantta topu yetiştirmenin gerçek oyuncuya
zorluğunu ölçmez. Sürekli Mod, Günlük Bölüm ve etkinlik bölümleri ölçülmedi (ilki son bölümün hızını alıyor, öbürleri
değişmedi). Her bölüm 3 kez; toplam yön sağlam, tek bölümün sonucu değil.
