# src/pul: pul koleksiyonu (yalnız kayıt yapısı)

Kems'in bütün oyunlarında ortak olan pul koleksiyonunun (Kemal, 15–16 Kasım 2026; tasarım
belgesi 0.49) DK Lite'taki yeri. Ortak standart: Kems Ajans deposunda `docs/pul-koleksiyonu.md`.
Düzen kart oyunundaki `src/pul/` klasöründen alındı.

- `seri.ts`: 3+1 hesabı (kart oyunundakiyle birebir aynı). Girdi: kazanılan aylar (`"YYYY-AA"`
  listesi) ve bugün. Saf; ekrana dokunmaz.
- `pullar.ts`: görsel kaydı ve koleksiyonun ilk ayı (`PUL_BASLANGIC`, 2026-10). Anahtar `"YYYY-AA"`
  (aylık pul) ya da `"YYYY-Q1"`..`"YYYY-Q4"` (büyük pul). 1 Aralık 2026: Kemal'in onayladığı 4 pul.
- `pul.ts`: tek pulun çizimi (tırtıklı çerçeve ya da pulun resmi). Kart oyunundaki `Pul.tsx`'in DOM hâli.
- `sayfa.ts`: koleksiyon sayfası, Albüm → Pullar sekmesi. Kart oyunundaki `KoleksiyonSayfasi.tsx`'in DOM hâli.
- `kazanma.ts`: kazanılan aylar, telefonda (`dk-lite-pul`). Kural şimdilik DENEME: oyun o ay açılınca
  o ayın pulu gelir (`src/main.ts`).

Henüz yok (sonraki iş, sırası Kemal'le):

- Ayın görevi (0.49): bitince o ayın pulunun gelmesi; `pulAyiniKazan` çağrısı `main.ts`'ten görevin
  bittiği yere taşınır.

KKM → Ürünler → Pullar bu klasörü okumaz; bütün oyunların pul kaydı Kems Ajans deposundaki
`kkm/pullar.json`'da (DK Lite satırı `dk-lite`).
