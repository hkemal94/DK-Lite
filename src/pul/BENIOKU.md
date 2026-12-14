# src/pul: pul koleksiyonu (yalnız kayıt yapısı)

Kems'in bütün oyunlarında ortak olan pul koleksiyonunun (Kemal, 15–16 Kasım 2026; tasarım
belgesi 0.49) DK Lite'taki yeri. Ortak standart: Kems Ajans deposunda `docs/pul-koleksiyonu.md`.
Düzen kart oyunundaki `src/pul/` klasöründen alındı.

- `seri.ts`: 3+1 hesabı (kart oyunundakiyle birebir aynı). Girdi: kazanılan aylar (`"YYYY-AA"`
  listesi) ve bugün. Saf; ekrana dokunmaz.
- `pullar.ts`: görsel kaydı ve koleksiyonun ilk ayı (`PUL_BASLANGIC`, 2027-01; Kemal, 7 Aralık 2026). Anahtar `"YYYY-AA"`
  (aylık pul) ya da `"YYYY-Q1"`..`"YYYY-Q4"` (büyük pul). Kemal'in onayladığı 4 pul (1 Aralık 2026) 7 Aralık'ta
  bir yıl ötelendi: 2027-10, 2027-11, 2027-12, 2027-Q4. 9 Aralık 2026'da 2027'nin 1. çeyreği girdi: 2027-01, 2027-02,
  2027-03, 2027-Q1. 14 Aralık 2026'da 2. ve 3. çeyrek girdi: 2027-04..06, 2027-Q2, 2027-07..09, 2027-Q3
  (2027'nin bütün pulları kayıtta).
  Günlük Bölüm takvimi Ekim 2026'dan başlar; 2027'den önceki aylar pul vermez.
- `pul.ts`: tek pulun çizimi (tırtıklı çerçeve ya da pulun resmi). Kart oyunundaki `Pul.tsx`'in DOM hâli. Soluk pulda kenar tam, resim siluet.
- `acilis.ts`: pulun açılışı (1 Aralık 2026). Kazanıldığı an ("Ayın pulu!" penceresi) oynar; orada görülmeyen pul
  takvimde ya da Pullar'da bir kez. Gösterilenler bu cihazda (`dk-lite-pul-acilislari`).
- `sayfa.ts`: koleksiyon sayfası, Albüm → Pullar sekmesi. Kart oyunundaki `KoleksiyonSayfasi.tsx`'in DOM hâli.
- `kazanma.ts`: kazanılan aylar. Ayrı kayıt yok: günlük bölümün yıldızlarından hesaplanır (`src/gunlukBolum.ts`,
  `dk-lite-gunluk-bolum`). Kural (Kemal, 1 Aralık 2026; tasarım belgesi 0.55): ayın bütün günlerinin günlük bölümü
  kazanılınca o ayın pulu; çeyreğin üç pulu tamamlanınca büyük pul. Geçmiş ay sonradan tamamlanabilir.

KKM → Ürünler → Pullar bu klasörü okumaz; bütün oyunların pul kaydı Kems Ajans deposundaki
`kkm/pullar.json`'da (DK Lite satırı `dk-lite`).
