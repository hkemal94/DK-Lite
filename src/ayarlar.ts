// Öneri oyununun bütün ayarları bu dosyada.
// Buradaki sayılar onaylı (Kemal, 7 Aralık 2026, DK Lite 1.0); önceden deneme değeriydi.
// Aralıklar tasarım belgesi 7.1'den.

// ---------- Numaralı bölümler ----------

// Kaç bölüm var. Kemal'in kararı (22 Ekim): ilk sürüm 10 bölüm.
// Kemal, 29 Ekim 2026: "bölümleri 30'a çıkarabilirsin" (ileride yaklaşık 500 bölüm).
// Sayı yalnız burada değişir; harita, kayıt ve zorluk kendiliğinden uyar.
// Kemal, 5 Kasım 2026 gecesi: "kaç adet yeni ürünümüz varsa ona göre onluk sistemde yeni
// bölüm hazırla" → 15 hediye ürün, her 10 bölümde bir; "150 bölüm". Bunun önünde 0. bölüm
// (ipuçlu başlangıç bölümü) var; o BOLUM_SAYISI'na girmez.
import { t } from './dil';
import { denemeAcikMi } from './deneme';
// Panelle değişen ayarlar tek dosyada (Kemal, 9 Kasım: KKM'de "sürükle bırakla" düzenleme paneli).
// Biçimi docs/ayar-dosyasi.md; denetimi araclar/ayar-denetimi.mjs (derlemeden önce çalışır).
import AYAR from './veri/oyun-ayarlari.json';
// Kemal, 9 Kasım: "300 bölüm ... 10 adet lokasyon", sonra "3 lokasyon daha ... 390 olsun".
export const BOLUM_SAYISI: number = AYAR.bolumSayisi;

// Bir bölümün zorluk ayarları.
export interface BolumZorlugu {
  sutun: number; // alttaki sütun sayısı (önerilen aralık 3–5)
  urunler: string[]; // bölümde gelen ürünler (URUNLER'deki id); kaç tane olduğu çeşit sayısıdır
  musteri: number; // bölümdeki toplam müşteri (sırayla gelirler)
  istekEnAz: number; // bir müşterinin istediği adet: en az
  istekEnCok: number; // bir müşterinin istediği adet: en çok
  bantYeri: number; // bantta kaç yer var
  ikiCesitOrani: number; // müşterilerin ne kadarı iki çeşit ister (0: hiçbiri, 0.5: yarısı)
  cesit?: number; // kuralla kurulan bölümde çeşit sayısı (ürünler sonra seçilir)
}

// Zorluk tablosu: sıra bölüm numarasıdır (ilk satır Bölüm 1).
// Kemal, 22 Ekim: "bölümlerde zorluk daha yavaş artsın". Artış adımı eskisinin
// yaklaşık yarısı: her bölümde yalnız bir şey biraz zorlaşır. Bölüm 1 aynı kaldı.
// Bölüm 1'den 10'a toplam artış: müşteri 8 → 12 (eskiden 16), çeşit 3 → 4 (eskiden 5),
// sütun 4'te kalır (eskiden 5'e çıkıyordu), istek 2–3 → 3–4, bant yeri 12 → 10 (eskiden 9).
// Son bölüm eski tablonun 4.–5. bölümü kadar zor.
// Sayılar onaylı (Kemal, 7 Aralık 2026).
// Tablo 1–10. bölümdür; 11. bölümden sonrası aşağıdaki bolumZorlugu'nda kuralla gelir.
//
// Ürünler (Kemal, 29 Ekim: "zorlaştıkça çeşitler eklensin"): çeşit SAYISI eski
// tablodaki gibi (3, sonra 4) kalır ki zorluk değişmesin; bölüm ilerledikçe
// yeni türler gelir: 1–2 yalnız dondurma, 3'ten tatlılar, 6'dan içecekler.
// Her bölümde en az iki dondurma çeşidi var. Hangi bölümde hangi ürün: onaylı (Kemal, 7 Aralık 2026).
// İki çeşit isteyen müşteri (Kemal, 29 Ekim: "Ortalardan itibaren"): 6. bölümden;
// oranı onaylı (Kemal, 7 Aralık 2026).
// Bölüm uzunluğu (Kemal, 30 Ekim: bölümler "Kısa geldi"; "İkisi birden, az az";
// "Biraz (1,5 kat)"): müşteri sayısı yaklaşık 1,25 kat, müşteri başına istenen
// adet yaklaşık 1,2 kat; bölüm toplamda yaklaşık 1,5 kat uzun (2–3 dakika).
// Çeşit sayısı, bant yeri ve iki çeşit oranı değişmedi. Sayılar onaylı (Kemal, 7 Aralık 2026).
// Ürünler burada yazmaz: her bölümün ürünü bolumUrunleri ile seçilir; tabloda yalnız çeşit sayısı var.
export const BOLUM_ZORLUKLARI: BolumZorlugu[] = AYAR.bolumler.ilkBolumler.map((z) => ({ ...z, urunler: [] }));

// 11. bölümden sonrası: tablo yerine kural (Kemal, 29 Ekim 2026: 30 bölüm; ileride
// yaklaşık 500). Satır satır yazmak yerine kural, ki bölüm sayısı arttıkça kendiliğinden uzasın.
// Bütün sayılar onaylı (Kemal, 7 Aralık 2026).
// İlke (Kemal, 22 Ekim): zorluk yavaş artsın, her adımda yalnız bir şey biraz zorlaşsın.
// Bu yüzden aşağıdaki artışlar farklı bölümlere düşer (11, 14, 15, 16, 18, 19, 22, 23, 25, 26, 27).
// Başlangıç 10. bölümün değerleri: sütun 4, çeşit 4, müşteri 15, istek 3–5, bant yeri 10, iki çeşit 0.5.

// Müşteri: her 4 bölümde bir müşteri daha (yavaş uzasın diye); 15. bölümde 17.
// En çok 17 (8 Aralık 2026'ya kadar 22; Kemal: ileri bölümlerde müşteri fazla, en çok 20 ve nadiren). DENEME.
// Zor bölüm 19, çok zor bölüm 20 olur (MUSTERI_EN_COK).
const KURAL = AYAR.bolumler.kural;
// Basamaklı değer: "şu bölümden itibaren şu" satırlarından bölüme düşeni (satırlar artan sırada).
function basamak(satirlar: { bolumden: number; deger: number }[], no: number): number {
  let d = satirlar[0].deger;
  for (const s of satirlar) if (no >= s.bolumden) d = s.deger;
  return d;
}
function kuralMusteri(no: number): number {
  const m = KURAL.musteri;
  return Math.min(m.enCok, m.baslangic + Math.ceil((no - 10) / m.herKacBolumdeBir));
}
// Çeşit sayısı: 16. bölümden 5, 25. bölümden 6. En çok 6 (sütun 4 iken daha fazlası
// sütunları tıkar).
function kuralCesit(no: number): number {
  return Math.min(6, basamak(KURAL.cesit, no));
}
// Bant yeri: 14. bölümden 9, 22. bölümden 8. En az 7 (bant çok daralırsa
// oyuncu hamle yapamaz hâle gelir).
function kuralBantYeri(no: number): number {
  return Math.max(7, basamak(KURAL.bantYeri, no));
}
// İki çeşit isteyen müşteri oranı: 18. bölümden 0.6, 26. bölümden 0.7.
function kuralIkiCesit(no: number): number {
  return Math.min(0.7, basamak(KURAL.ikiCesitOrani, no));
}
// Ürünler: yalnız URUNLER'deki mevcut ürünler. Her bölümde iki dondurma çeşidi;
// kalan yerler tatlı ve içecekten dönüşümlü. Seçim bölüm numarasından çıkar,
// aynı bölüm her açılışta aynı ürünleri verir. Hangi bölümde hangi ürün: onaylı (Kemal, 7 Aralık 2026).
// ---------- Ürün düzeni: başlangıç ve hediyeler (Kemal, 5 Kasım 2026 gecesi) ----------
// Başlangıçta yalnız üç dondurma. Geri kalan bütün ürünler hediye: 0. bölümde ve sonra her
// 10 bölümde bir (10, 20 ... 140), birer birer (Kemal: "1'er 1'er"): içecek, dondurma, tatlı
// sırayla. Hediye o bölüm ilk kez kazanılınca açılır; ürün sonraki bölümde ilk kez gelir.
// "İlk onda başka hediye istemiyorum": ilk bölümlerdeki ürünler de bu sıraya taşındı.
export const BASLANGIC_URUNLERI: string[] = AYAR.baslangicUrunleri;
// Hediyeler ve bölümleri (Kemal, 9 Kasım: "10'da bir devam etmeyelim ... arttırarak", "Baştan artarak
// dağıt"; aralık 5'ten 21'e yavaşça artar, onaylı, Kemal 7 Aralık 2026). Sıra ve bölümler ayar dosyasında.
export const HEDIYE_SIRASI: string[] = AYAR.hediyeler.map((h) => h.urun);
export const HEDIYE_BOLUMLERI: number[] = AYAR.hediyeler.map((h) => h.bolum);
export const YENI_URUN_SAYISI: number = AYAR.yeniUrun.sayi;
export const YENI_URUN_SURESI: number = AYAR.yeniUrun.sure; // bir ürün açıldıktan sonra kaç bölüm "yeni" sayılır (onaylı, Kemal 7 Aralık 2026)
// Ürünün hediye olarak verildiği bölüm (başlangıç ürünleri için -1).
export function hediyeBolumu(id: string): number {
  const i = HEDIYE_SIRASI.indexOf(id);
  return i < 0 ? -1 : HEDIYE_BOLUMLERI[i];
}
// Bu bölüm ilk kez kazanılınca açılan hediye ürün (yoksa null).
export function bolumHediyesi(no: number): string | null {
  const i = HEDIYE_BOLUMLERI.indexOf(no);
  return i < 0 ? null : HEDIYE_SIRASI[i] ?? null;
}
function urunIzinli(id: string, no: number): boolean {
  return no > hediyeBolumu(id);
}

// Bölümün ürünleri: o bölüme kadar açılmış ürünlerden, bölüm numarasına göre dönüşümlü
// (aynı bölüm her açılışta aynı). En az iki dondurma; kalanı tatlı ve içecekten. Bir önceki
// bölümde açılan hediye bu bölümde mutlaka gelir. Hangi bölümde hangi ürün: onaylı (Kemal, 7 Aralık 2026).
// `d`: dönüşüm sırası (hangi ürünün sırası geldiği). Numaralı bölümlerde bölüm numarasıdır; sonsuz
// bölümlerde (tasarım belgesi 0.50) seriden ve aşamadan gelir, `no` yalnız hangi ürünlerin açık olduğunu söyler.
function bolumUrunleri(no: number, cesit: number, d: number = no): string[] {
  const havuz = URUNLER.map((u) => u.id).filter((id) => urunIzinli(id, no));
  const tur = (id: string) => URUNLER.find((u) => u.id === id)?.tur;
  const dondurma = havuz.filter((id) => tur(id) === 'dondurma');
  const tatli = havuz.filter((id) => tur(id) === 'tatli');
  const icecek = havuz.filter((id) => tur(id) === 'icecek');
  cesit = Math.min(cesit, havuz.length);
  const secim: string[] = [];
  const ekle = (id: string | undefined) => {
    if (id && !secim.includes(id) && secim.length < cesit) secim.push(id);
  };
  ekle(bolumHediyesi(no - 1) ?? undefined);
  // Son açılan 3 ürün daha sık gelir (Kemal, 9 Kasım: "6 kalsın, yeniler sık gelsin"):
  // her biri bölümlerin kabaca 2/3'ünde (sabit sırayla), eskiler sırayla döner. Onaylı (Kemal, 7 Aralık 2026).
  // "Yeni" sayılan: son YENI_URUN_SURESI bölümde açılan. Hediyeler bitince (290'dan sonra) aynı üç
  // ürün yüz bölüm boyunca öne çıkmasın; karışım dengeye döner (9 Kasım, 390 bölüm).
  const yeniler = HEDIYE_SIRASI.filter((id) => urunIzinli(id, no) && no - hediyeBolumu(id) <= YENI_URUN_SURESI)
    .sort((a, b) => hediyeBolumu(b) - hediyeBolumu(a))
    .slice(0, YENI_URUN_SAYISI);
  yeniler.forEach((id, k) => {
    if ((d + k) % 3 !== 0 && secim.length < cesit - 2) ekle(id);
  });
  const dondurmaSayisi = Math.min(dondurma.length, Math.max(2, cesit - tatli.length - icecek.length));
  for (let k = 0; secim.filter((id) => tur(id) === 'dondurma').length < dondurmaSayisi && k < dondurma.length; k++) {
    ekle(dondurma[(d + 2 * k) % dondurma.length]);
  }
  let t = 0;
  let c = 0;
  for (let k = 0; secim.length < cesit && k < 40; k++) {
    const tatliSirasi = (k + d) % 2 === 0;
    if (tatliSirasi && t < tatli.length) ekle(tatli[(d + t++) % tatli.length]);
    else if (c < icecek.length) ekle(icecek[(d + c++) % icecek.length]);
    else if (t < tatli.length) ekle(tatli[(d + t++) % tatli.length]);
    else ekle(dondurma[(d + k) % dondurma.length]);
  }
  return secim;
}


// ---------- 10'luk dilimlerde testere dişi zorluk (Kemal, 5 Kasım 2026: "10'luk dilim") ----------
// Araştırma: docs/arastirma-zorluk-ve-baglilik.md. Her 10 bölüm bir dilim:
// 5. bölüm "Zor", 6. bölüm rahatlatan, 10. bölüm "Çok zor" (kazanınca sandık),
// öbürleri yavaş artar. Ürünler her bölümün kendi ürünleri kalır; yalnız sayılar değişir.
// Zor ve çok zor bölümlerdeki artışlar ve rahat bölümün ne kadar kolay olduğu onaylı (Kemal, 7 Aralık 2026).
export type BolumTuru = 'normal' | 'zor' | 'cok-zor' | 'rahat';
// İlk dilimde (1–10) yalnız 10. bölüm çok zor; 5. ve 6. normal (Kemal, 5 Kasım:
// ilk zor bölüm "10. bölüm", yeni oyuncu alışsın diye).
export function bolumTuru(no: number): BolumTuru {
  no = Math.max(1, Math.floor(no));
  const p = ((no - 1) % 10) + 1;
  if (p === 10) return 'cok-zor';
  if (no <= 10) return 'normal';
  return p === 5 ? 'zor' : p === 6 ? 'rahat' : 'normal';
}
// Zor bölüm: 2 müşteri fazla, bantta 1 yer az, iki çeşit isteyen biraz fazla.
const ZOR_EK = AYAR.bolumler.zor;
// Çok zor bölüm: 3 müşteri fazla, bantta 2 yer az, iki çeşit isteyen daha fazla.
const COK_ZOR_EK = AYAR.bolumler.cokZor;
// Rahat bölüm: sayıları 3 bölüm öncekinin sayıları kadar (ürünleri kendi ürünleri).
const RAHAT_GERI: number = AYAR.bolumler.rahatGeri;
// Bant hiçbir bölümde bundan dar olmaz; iki çeşit oranı bundan fazla olmaz.
const BANT_EN_AZ: number = AYAR.bolumler.bantEnAz;
const IKI_CESIT_EN_COK: number = AYAR.bolumler.ikiCesitEnCok;
// Müşteri tavanı (Kemal, 8 Aralık 2026: "ileri bölümlerde 22–28 müşteri fazla; çoğu bölümde daha az, en çok 20
// ve nadiren; zorluk yeni öğeler ve hızdan gelsin"). Zor ve çok zor eklemesinden sonra da hiçbir bölüm bunu geçmez.
// DENEME (tasarım belgesi 0.74).
export const MUSTERI_EN_COK: number = AYAR.bolumler.musteriEnCok;

// Bölüm numarasına (1'den) göre zorluk: önce düz artan taban, sonra bölümün türüne göre ayar.
export function bolumZorlugu(no: number): BolumZorlugu {
  no = Math.max(0, Math.floor(no));
  if (no === 0) return OGRETICI_BOLUM;
  const z = sayilarlaZorluk(no);
  return { ...z, urunler: bolumUrunleri(no, z.urunler.length || z.cesit || 3) };
}

// 0. bölüm (Kemal: "0. Bölüm yap istersen tutorial gibi"; "İpuçlu kolay bölüm"): üç müşteri,
// başlangıçtaki üç dondurma, geniş bant. Kaybedilmez (kaybederse sessizce yeniden başlar).
const OGRETICI_BOLUM: BolumZorlugu = {
  sutun: 4, urunler: BASLANGIC_URUNLERI, musteri: 3, istekEnAz: 2, istekEnCok: 2, bantYeri: 12, ikiCesitOrani: 0,
};

function sayilarlaZorluk(no: number): BolumZorlugu & { cesit?: number } {
  const t = tabanZorluk(no);
  const tur = bolumTuru(no);
  const yuvarla = (x: number) => Math.round(x * 100) / 100;
  if (tur === 'zor' || tur === 'cok-zor') {
    const ek = tur === 'zor' ? ZOR_EK : COK_ZOR_EK;
    return {
      ...t,
      musteri: Math.min(MUSTERI_EN_COK, t.musteri + ek.musteri),
      bantYeri: Math.max(BANT_EN_AZ, t.bantYeri - ek.bantEksik),
      ikiCesitOrani: t.ikiCesitOrani > 0 ? yuvarla(Math.min(IKI_CESIT_EN_COK, t.ikiCesitOrani + ek.ikiCesit)) : 0,
    };
  }
  if (tur === 'rahat') {
    const k = tabanZorluk(Math.max(1, no - RAHAT_GERI));
    return {
      ...t,
      musteri: Math.min(t.musteri, k.musteri),
      istekEnAz: Math.min(t.istekEnAz, k.istekEnAz),
      istekEnCok: Math.min(t.istekEnCok, k.istekEnCok),
      bantYeri: Math.max(t.bantYeri, k.bantYeri),
      ikiCesitOrani: Math.min(t.ikiCesitOrani, Math.max(k.ikiCesitOrani, t.ikiCesitOrani > 0 ? 0.3 : 0)),
    };
  }
  return t;
}

// ---------- Lokasyon dalgası: testere dişi (Kemal, 30 Kasım 2026) ----------
// "Testere dişi gibi": 391. bölümden (14. lokasyon) sonra her lokasyonun başı kolay, 30 bölümde
// zorlaşır; yeni lokasyonda biraz düşer, ama her seferinde bir öncekinden biraz yüksekten başlar.
// Lokasyonun k. sırası (0: dalganın ilk lokasyonu) için başlangıç ve bitiş değerleri
// `lokasyonBasiArtis` × k kadar yukarı kayar; aradaki bölümler düz çizgiyle artar (yuvarlanır).
// 10'luk dalga (zor, rahat, çok zor) bunun üstüne eskisi gibi biner. Sayılar onaylı (Kemal, 7 Aralık 2026).
// 0–390 bu kurala girmez; dizilimleri değişmez.
const DALGA = AYAR.bolumler.lokasyonDalgasi;
type DalgaDegeri = { musteri: number; cesit: number; bantYeri: number; ikiCesitOrani: number };
export const DALGA_BOLUMU: number = DALGA.bolumden;
// Lokasyon başı artışı duran değerler (Kemal, 5 Aralık 2026: "18'den sonra müşteri sayısı artmasın, 17'deki
// sayıda kalsın; zorluğu yeni öğeler versin"; onaylı, Kemal 7 Aralık 2026): değer → artışın durduğu bölüm (bir lokasyonun ilk bölümü).
const ARTIS_DURUR = DALGA.artisDurur as unknown as Partial<Record<keyof DalgaDegeri, number>>;
function dalgaZorlugu(no: number): BolumZorlugu {
  const boy: number = AYAR.lokasyon.bolumSayisi; // bir lokasyondaki bölüm (30)
  const sira = no - DALGA.bolumden; // dalganın ilk bölümünden kaç bölüm sonra (0'dan)
  const k = Math.floor(sira / boy); // dalgadaki kaçıncı lokasyon (0'dan)
  const f = boy > 1 ? (sira % boy) / (boy - 1) : 1; // lokasyonda ne kadar ilerledi (0–1)
  const deger = (ad: keyof DalgaDegeri) => {
    // Artışı duran değer (ör. müşteri, 511'den; Kemal, 5 Aralık 2026) bir önceki lokasyonun kaymasında kalır.
    const durur = ARTIS_DURUR[ad];
    const kk = typeof durur === 'number' ? Math.min(k, Math.floor((durur - DALGA.bolumden) / boy) - 1) : k;
    const bas = DALGA.baslangic[ad] + kk * DALGA.lokasyonBasiArtis[ad];
    const son = DALGA.bitis[ad] + kk * DALGA.lokasyonBasiArtis[ad];
    return bas + (son - bas) * f;
  };
  return {
    sutun: KURAL.sutun,
    urunler: [],
    cesit: Math.min(6, Math.round(deger('cesit'))),
    musteri: Math.min(MUSTERI_EN_COK, Math.round(deger('musteri'))),
    istekEnAz: KURAL.istekEnAz,
    istekEnCok: KURAL.istekEnCok,
    bantYeri: Math.max(7, Math.round(deger('bantYeri'))),
    ikiCesitOrani: Math.min(IKI_CESIT_EN_COK, Math.round(deger('ikiCesitOrani') * 100) / 100),
  };
}

// Düz artan taban: 1–10 tablo, sonrası kural (29 Ekim'den beri); 391'den sonra lokasyon dalgası.
function tabanZorluk(no: number): BolumZorlugu {
  if (no <= BOLUM_ZORLUKLARI.length) return BOLUM_ZORLUKLARI[no - 1];
  if (no >= DALGA.bolumden) return dalgaZorlugu(no);
  const cesit = kuralCesit(no);
  return {
    sutun: KURAL.sutun, // sabit (Kemal'in 22 Ekim kararıyla tabloda da 4'te kaldı)
    urunler: [], // bolumZorlugu'nda bolumUrunleri ile dolar
    cesit,
    musteri: kuralMusteri(no),
    istekEnAz: KURAL.istekEnAz, // sabit: istek 3–5, 10. bölümdeki gibi
    istekEnCok: KURAL.istekEnCok,
    bantYeri: kuralBantYeri(no),
    ikiCesitOrani: kuralIkiCesit(no),
  };
}

// ---------- Sonsuz bölümler (tasarım belgesi 0.50; Kemal, 16 Kasım 2026) ----------
// Numaralı bölümler bitince kaybedene kadar süren bölümler (modun adı [Kemal]). Sayılar ayar
// dosyasının "sonsuz" bloğunda; eskiden onaysız olanlar Kemal 7 Aralık 2026'da onayladı.
const SONSUZ = AYAR.sonsuz;
// Seri puanı: her sonsuz bölümün puanı aşama katsayısıyla çarpılıp eklenir (kart oyunundaki formül a
// gibi). Katsayı = 1 + (aşama − 1) × artış; artış 0,5 (yarım kat; Kemal, 17 Kasım): Aşama 2 ×1,5, Aşama 3 ×2.
export const SONSUZ_ASAMA_BASI_ARTIS: number = SONSUZ.asamaBasiArtis;
// Her bu kadar aşamada sandık (Kemal, S6: "her 10 aşamada sandık").
export const SONSUZ_SANDIK_ARALIGI: number = SONSUZ.sandikAraligi;
// Her bu kadar aşamada sıradaki lokasyonun zemini (Kemal, S5: "her 30 aşamada").
export const SONSUZ_LOKASYON_ARALIGI: number = SONSUZ.lokasyonAraligi;
// Bölüm kurulurken bir kademede en çok bu kadar dizilim denenir; kazanma yolu bulunamazsa bölüm
// bir kademe kolay kurulur (çok zor → zor → normal → rahat). Onaylı (Kemal, 7 Aralık 2026).
export const SONSUZ_DENEME_SINIRI: number = SONSUZ.denemeSiniri;

export function sonsuzKatsayi(asama: number): number {
  return 1 + (Math.max(1, asama) - 1) * SONSUZ_ASAMA_BASI_ARTIS;
}
// Aşamanın lokasyonu (0: Liman): Aşama 1–30 Liman, 31–60 Stadyum ...; 13. lokasyondan sonra yine Liman.
export function sonsuzLokasyonu(asama: number): number {
  return Math.floor((Math.max(1, asama) - 1) / SONSUZ_LOKASYON_ARALIGI) % LOKASYONLAR.length;
}
// 10'luk dalga (Kemal, S3): her 10 aşamada 5. zor, 6. rahat, 10. çok zor; öbürleri normal.
export function sonsuzTuru(asama: number): BolumTuru {
  const p = ((Math.max(1, asama) - 1) % 10) + 1;
  return p === 10 ? 'cok-zor' : p === 5 ? 'zor' : p === 6 ? 'rahat' : 'normal';
}
const KADEMELER: BolumTuru[] = ['cok-zor', 'zor', 'normal', 'rahat'];
// Kaç kez kolaylaştırılabilir (rahattan daha kolayı yok).
export function sonsuzKolaylikEnCok(asama: number): number {
  return KADEMELER.length - 1 - KADEMELER.indexOf(sonsuzTuru(asama));
}
// Sonsuz bölümün zorluğu: numaralı bölümlerin en üst zorluğu (son 10'luk dilim; 420 için 411–420);
// aşama ilerledikçe artmaz, yalnız dalga sürer. `kolaylik`: kurulamayınca kaç kademe kolaylaştı.
// Ürünler bütün açılmış ürünlerden, numaralı bölümlerdeki dönüşümlü seçimle; sıra `donus`tan gelir.
export function sonsuzZorlugu(asama: number, donus: number, kolaylik = 0): BolumZorlugu {
  const tur = KADEMELER[Math.min(KADEMELER.length - 1, KADEMELER.indexOf(sonsuzTuru(asama)) + Math.max(0, kolaylik))];
  const p = ((Math.max(1, asama) - 1) % 10) + 1;
  // Dilimde bu türe düşen yer: çok zor 10., zor 5., rahat 6.; normal kendi yeri (zorlu yerden inince 4.).
  const yer = tur === 'cok-zor' ? 10 : tur === 'zor' ? 5 : tur === 'rahat' ? 6 : sonsuzTuru(asama) === 'normal' ? p : 4;
  const tavan = Math.max(10, Math.floor(BOLUM_SAYISI / 10) * 10 - 10);
  const z = sayilarlaZorluk(tavan + yer);
  return { ...z, urunler: bolumUrunleri(BOLUM_SAYISI + 1, z.urunler.length || z.cesit || 3, donus) };
}
// Sonsuz bölümlerde yeni öğelerin (buzlu, gizli, aceleci, kilitli sütun) hepsi açık: öğe eşikleri
// bu numaraya göre denetlenir (en üst dilimin numarası).
export const SONSUZ_OGE_NO: number = Math.max(10, Math.floor(BOLUM_SAYISI / 10) * 10);

// ---------- Günlük bölüm (tasarım belgesi 0.55; Kemal, 1 Aralık 2026) ----------
// Her gün herkese aynı bulmaca, tek orta zorluk; ayar dosyasının "gunluk" bloğu. Sayılar onaylı (Kemal,
// 7 Aralık 2026) (10. bölümün değerleri). Ürünler burada yok: çeşitler oyuncunun açtığı ürünlerle eşlenir
// (src/bolum.ts → gunlukBolumKur). Yeni öğeler (buzlu top, gizli top, aceleci müşteri, kilitli sütun,
// üç çeşit) günlük bölümde yok.
const GUNLUK = AYAR.gunluk;
export const GUNLUK_CESIT: number = GUNLUK.cesit;
export const GUNLUK_ZORLUGU: BolumZorlugu = {
  sutun: GUNLUK.sutun,
  urunler: [],
  musteri: GUNLUK.musteri,
  istekEnAz: GUNLUK.istekEnAz,
  istekEnCok: GUNLUK.istekEnCok,
  bantYeri: GUNLUK.bantYeri,
  ikiCesitOrani: GUNLUK.ikiCesitOrani,
};
// Hamle sınırı açık mı (Sürekli Mod'daki gibi; onaylı, Kemal 7 Aralık 2026).
export const GUNLUK_HAMLE_SINIRI: boolean = GUNLUK.hamleSiniri;

// Müşterinin sabrı (Kemal, 30 Ekim: "Sabir bitince gider ama cok hizli bitmesin sabir";
// "Uzun: 60 saniye"): bir müşteri bu kadar saniye bekler; başının üstündeki çubuk
// yavaşça azalır (yeşil → sarı → kırmızı). Bitince müşteri gider, onun puanı alınamaz.
// Kemal, 30 Ekim: "sabirlar biraz daha uzun olsun" (bant ürünü önünden ilk geçen
// müşteriye verir, bu böyle kalır; sondakiler daha uzun bekleyebilsin): 60'tan 90'a.
// 90 onaylı (Kemal, 7 Aralık 2026). Günlük Bölüm ve etkinlik bölümleri bunu alır.
export const SABIR_SN: number = AYAR.bolumler.sabir.dilimler[0]?.saniye ?? 90;
// Sabır dilimleri (hız; Kemal, 8 Aralık 2026: "zorluk yeni öğeler ve hızdan gelsin"): ileri bölümlerde
// müşteri daha kısa bekler. Dilimler ayar dosyasında ("sabir"); ilki onaylı, sonrakiler DENEME (tasarım belgesi 0.74).
// Sürekli Mod son dilimi alır (SONSUZ_OGE_NO ile çağrılır).
const SABIR_DILIMLERI: { bolumden: number; saniye: number }[] = AYAR.bolumler.sabir.dilimler;
export function bolumSabri(no: number): number {
  let sn = SABIR_SN;
  for (const d of SABIR_DILIMLERI) if (no >= d.bolumden) sn = d.saniye;
  return sn;
}
// Bir bölümde bu kadar müşteri sabrı bitip giderse bölüm kaybedilir
// (Kemal, 30 Ekim: "Üç kaçırma bölümü bitirir" ve "Yalnız puan gitsin" birlikte).
export const KACAN_EN_COK = 3;
// Çubuk bu orandan az kalınca sarı, bundan az kalınca kırmızı olur. Onaylı (Kemal, 7 Aralık 2026).
export const SABIR_SARI = 0.5;
export const SABIR_KIRMIZI = 0.25;

// Art arda doğru gönderim (Kemal, 30 Ekim: "Ek puan"): görünen bir müşterinin
// istediği (bantta olanlar düşüldükten sonra) bir şeyi göndermek "doğru" sayılır.
// Art arda SERI_BASLANGIC. doğru gönderimden itibaren her doğru gönderim
// SERI_EK_PUAN ek puan getirir; yanlış gönderim seriyi sıfırlar. Onaylı (Kemal, 7 Aralık 2026).
export const SERI_BASLANGIC = 3;
export const SERI_EK_PUAN = 2;

// Ekrandaki müşteri yeri sayısı (aynı anda en çok bu kadar müşteri görünür).
// Kemal, 22 Ekim: "Maksimum 5 ama her saniye maksimum musteri olmak zorunda degil".
// Yerler her an dolu değildir: bkz. MUSTERI_GELIS_ARALIGI_SN ve BASTA_MUSTERI.
export const AYNI_ANDA_MUSTERI = 5;

// Bir müşteri gidince yerine yenisi hemen değil, bu aralıkta rastgele
// bir bekleyişten sonra gelir (saniye): en az / en çok.
// Onaylı (Kemal, 7 Aralık 2026).
export const MUSTERI_GELIS_ARALIGI_SN = { enAz: 1, enCok: 5 };

// Bölüm başında kaç müşteriyle başlanır: en az / en çok.
// Ötekiler yukarıdaki aralıkla teker teker gelir.
// Onaylı (Kemal, 7 Aralık 2026).
export const BASTA_MUSTERI = { enAz: 2, enCok: 3 };

// Sütunlara müşterilerin istediğinden fazla top konur ki hata yapma payı olsun.
// Kemal, 22 Ekim: "Erime kurali gelirse cok daha fazla top koyulmali ki
// insanlarin hata yapma luksu olsun".
// 0.5: istenen toplamın yarısı kadar fazla top. Fazlalar çeşitlere dengeli dağılır.
// Kemal'in kararı (22 Ekim, "Şimdiki gibi, istenenin yarısı kadar fazla");
// her bölümde aynı.
export const FAZLA_TOP_ORANI = 0.5;

// Ortak saklı sıra (ve bölüm başında sütunlara dizilen toplar) tek tek karıştırılır;
// öbek yoktur. Aynı çeşit art arda en çok bu kadar gelir.
// Kemal, 22 Ekim: "Toplar tek tek karıştırılsın; art arda aynı çeşit daha az gelsin".
// Onaylı (Kemal, 7 Aralık 2026).
export const ORTAK_SIRA_ART_ARDA_EN_COK = 2;

// Bant bir turu kaç saniyede döner (büyüdükçe yavaşlar; sakin oyuncu için yavaş).
// Onaylı (Kemal, 7 Aralık 2026).
export const BANT_TUR_SANIYE = 12;

// Bandın hızı bölüme göre (Kemal, 10 Aralık 2026: "Hız da zorluğa girsin. Bölüm bölüm bant hızını zorluk
// eğrisine göre ayarla (kolay bölümlerde hızlı, zorlaştıkça yavaş)"). Bu oyunda hızlı bant kolaylaştırır
// (müşterinin sabrı saniyeyle, bandın yolu turla; docs/denemeler/bant-hizi-2026-12-10.md). Kat, yukarıdaki
// tur süresinin hızına çarpılır (1,2: tur 10 sn). Noktalar ayar dosyasında (`bolumler.bantHizi`); aradaki
// bölümler düz çizgiyle geçer, bölümden bölüme sıçrama yok. Erime, kilitli yer ve yön değişimi turla sayılır;
// bant hızlanınca onlar da birlikte hızlanır (bugünkü gibi). Bütün sayılar DENEME (tasarım belgesi 0.77).
const BANT_HIZI_NOKTALARI: { bolum: number; kat: number }[] = AYAR.bolumler.bantHizi.noktalar;
export function bolumBantKati(no: number): number {
  const n = BANT_HIZI_NOKTALARI;
  if (!n.length) return 1;
  if (no <= n[0].bolum) return n[0].kat;
  for (let i = 1; i < n.length; i++) {
    if (no <= n[i].bolum) {
      const f = (no - n[i - 1].bolum) / (n[i].bolum - n[i - 1].bolum);
      return n[i - 1].kat + (n[i].kat - n[i - 1].kat) * f;
    }
  }
  return n[n.length - 1].kat;
}
// Sürekli Mod numaralı bölümlerin en üst zorluğunu aldığı için bandı da son bölümün hızındadır (sabırdaki gibi).
export const SONSUZ_BANT_KATI: number = bolumBantKati(BOLUM_SAYISI);

// Hızlandırma düğmesine basınca oyun bu kadar kat hızlı akar (bant, erime,
// müşteri gelişi, uçuşlar). Tekrar basınca normale döner.
// Kemal'in kararı (22 Ekim): 2 kat.
export const HIZ_KATI = 2;

// Sütundan gönderme biçimi:
//  'dokun' : sütuna dokununca hemen gider.
//  'tut'   : sütuna basılı tutunca (TUTMA_MS kadar) gider.
// Onaylı (Kemal, 7 Aralık 2026).
export const GONDERME_BICIMI: 'dokun' | 'tut' = 'dokun';
export const TUTMA_MS = 300;

// Bir gönderişte (dokunuş ya da basılı tutuş) sütunun üstünden banda kaç top gider.
// 1: her seferinde yalnız en üstteki top gider (Kemal, 21 Ekim: "tek tek gitsin, toplu değil").
// Üstteki aynı çeşitler bu sayıdan fazlaysa kalanlar sütunda bekler.
// Onaylı (Kemal, 7 Aralık 2026).
export const TEK_SEFERDE_TOP = 1;

// Her sütunda kaç top görünür (bölüm başında her sütuna bu kadar top dizilir).
// Geri kalan bütün toplar tek bir ortak saklı sırada durur (çizilmez, sayısı yazmaz);
// bir sütundan top gidince kalanlar yukarı kayar, ortak sıradan sıradaki top
// o sütunun en altına gelir. Ortak sıra bitince sütunlar kısalır.
// Kemal, 21 Ekim: "bütün gelecekleri görmemem lazım ... alttan gelmeye devam etmesi lazım".
// Kemal, 22 Ekim: "Saklı toplar ortak bir yerde dursun; bir sütun azaldıkça alttan ona gelsin."
// Onaylı (Kemal, 7 Aralık 2026).
export const SUTUNDA_GORUNEN_TOP = 4;

// Erime: bantta alınmayan top bu kadar tur sonra erir ve kaybolur (yeri açılır).
// Tur = bant bir kez döner (BANT_TUR_SANIYE). 0: erime yok.
// Oyun içindeki küçük düğmeyle biçimler arasında geçilir; Kemal oynayıp seçer.
// Seçilen biçim bölüm değişince de kalır; sayfa yenilenince varsayılana döner.
export const ERIME_BICIMLERI = [
  { tur: 0, yazi: 'Yok', kisa: 'Bozulma yok' },
  { tur: 1, yazi: '1 tur sonra', kisa: 'Bozulma: 1 tur' },
  { tur: 2, yazi: '2 tur sonra', kisa: 'Bozulma: 2 tur' },
];
// Varsayılan biçimin sırası (2: "2 tur sonra").
// Kemal, 22 Ekim: "2 tur olsun ama 1. turun sonunda kazanacağın puan %50'ye düşsün".
export const ERIME_VARSAYILAN = 2;

// Eriyen topun yavaşça solup küçülerek kaybolma süresi (milisaniye).
// Onaylı (Kemal, 7 Aralık 2026).
export const ERIME_MS = 1500;

// ---------- Puan ve yıldız ----------

// Banttan müşteriye giden her top bu kadar puan kazandırır.
// Onaylı (Kemal, 7 Aralık 2026).
export const TOP_PUANI = 10;

// Bantta bu kadar turdan uzun kalmış top alınırsa puanı düşer.
// Kemal, 22 Ekim: "1. turun sonunda kazanacağın puan %50'ye düşsün".
export const GEC_TOP_TURU = 1;

// Geç alınan topun puanı tam puanın bu oranıdır.
// Kemal'in kararı (22 Ekim, "%50"); deneme değeri değil.
// Yalnız erime açıkken ("1 tur sonra", "2 tur sonra"). "Erime yok"ta her top tam puan
// ve 1 turu geçen top soluklaşmaz (Kemal, 22 Ekim: "Hayır, yalnız erime açıkken").
export const GEC_TOP_PUAN_ORANI = 0.5;

// Geç kalmış (yarım puanlı) topun bantta solukluğu (1: hiç soluk değil).
// Onaylı (Kemal, 7 Aralık 2026).
export const GEC_TOP_SOLUKLUK = 0.6;

// Yıldız eşikleri: bölümün en yüksek olası puanına (her top tam puanla alınırsa)
// oranla. Kazanınca en az 1 yıldız; oran 0.7 ve üstüyse 2, 0.9 ve üstüyse 3.
// Kaybedince yıldız yok.
// onaylı (Kemal, 7 Aralık 2026).
export const YILDIZ_ESIKLERI = [0, 0.7, 0.9];

// Ürünler (Kemal, 29 Ekim soru turu; tasarım belgesi 0.14): harflerin yerine
// gerçek dondurma çeşitleri; bölümler ilerledikçe tatlılar ve içecekler de gelir.
// Adlar ve hangi ürünlerin olacağı Kemal'in seçimi. Renkler taslak.
// Sıra önemli değil; bölümler ürünü `id` ile seçer (BOLUM_ZORLUKLARI).
export type UrunTuru = 'dondurma' | 'tatli' | 'icecek';
export interface Urun {
  id: string;
  ad: string;
  tur: UrunTuru;
  renk: string; // dondurma topunun rengi (tatlı ve içecekte simgenin ana rengi)
}
// Ürünler ayar dosyasında (resimleri public/gorseller/urunler/<id>.webp). Çizimler Canva; kaynak docs/lisanslar.md.
export const URUNLER: Urun[] = AYAR.urunler.map((u) => ({ ...u, tur: u.tur as UrunTuru }));

// Ürünün URUNLER içindeki sırası (oyun içinde ürünler bu sırayla tutulur).
export function urunSirasi(id: string): number {
  const i = URUNLER.findIndex((u) => u.id === id);
  if (i < 0) throw new Error(`Bilinmeyen ürün: ${id}`);
  return i;
}

// ---------- Kazanç: yeni ürün açılır ----------
// Bu bölümde ilk kez gelen hediye ürün(ler) (bir önceki bölümün hediyesi). 5 Kasım gecesinden
// beri yalnız hediyeler "yeni ürün" sayılır (0, 10, 20 ... bölümlerin hediyesi).
export function bolumdeYeniUrunler(no: number): string[] {
  const h = bolumHediyesi(no - 1);
  return h ? [h] : [];
}

// ---------- Can ve ödül sandığı (Kemal, 5 Kasım 2026) ----------
// Kemal'in seçimleri: "5 can"; can "Yalnız kaybedince" gider; "Zamanla dolar, 30 dk";
// sonra (5 Kasım akşamı): "dakikayı yarım saatten 15 dakikaya düşür".
export const CAN_EN_COK = 5;
// Hediyeyle (günlük ödül, sandık) çıkılabilecek en çok can; zamanla dolan can CAN_EN_COK'ta durur.
export const HEDIYE_CAN_EN_COK = 6;
export const CAN_DOLUM_DK = 15;
// Sandık: "10 bölümde bir sandık açılsın ve bazen bir can versin bazen canı doldursun
// bazen 1 saat süresiz can versin". 10., 20., 30. ... bölüm ilk kez kazanılınca açılır.
export const SANDIK_ARALIGI = 10;
export const SINIRSIZ_CAN_DK = 60;
// Sandıktan hangisinin çıkacağı (Kemal, 5 Kasım: "Sınırsız can nadir"): +1 can sık,
// canlar dolar orta, 1 saat sınırsız can nadir. Şanslar ekibin; onaylı (Kemal, 7 Aralık 2026).
export type SandikOdulu = 'bir-can' | 'canlar-dolu' | 'sinirsiz';
export const SANDIK_SANSLARI: { odul: SandikOdulu; sans: number }[] = [
  { odul: 'bir-can', sans: 0.5 },
  { odul: 'canlar-dolu', sans: 0.35 },
  { odul: 'sinirsiz', sans: 0.15 },
];
export function sandikOdulSec(rastgele: number): SandikOdulu {
  let t = 0;
  for (const s of SANDIK_SANSLARI) {
    t += s.sans;
    if (rastgele < t) return s.odul;
  }
  return SANDIK_SANSLARI[0].odul;
}
// Bölümler ekranında bir sayfadaki bölüm sayısı (Kemal, 5 Kasım: "Daha küçük sayfalar
// mesela 20'li veya 12'li gibi"; 20 seçildi: satırda 4, 5 satır telefona sığar).
// 5 Kasım gecesi: 150 bölüm, künyedeki 5 mahalle; Kemal: "bir mahalleye de 30'ar bölüm koyabilirsin".
export const SAYFADA_BOLUM: number = AYAR.lokasyon.bolumSayisi;

// ---------- Yeni öğeler (Kemal, 5 Kasım 2026 gecesi: "Her mahallede bir") ----------
// Her mahallenin ilk bölümünde bir yeni öğe tanıtılır; o bölümden sonra bütün
// bölümlerde gelebilir. Adları [Kemal]; koddaki adlar yalnız ne olduğunu anlatır.
// Oranlar ve süreler onaylı (Kemal, 7 Aralık 2026).

// Buzlu top (Stadyum, 31. bölümden): buz içindeki top iki dokunuşta çözülür, sonra gider.
const YENI_OGE = AYAR.bolumler.yeniOgeler;
export const BUZLU_TOP_BOLUMU: number = YENI_OGE.buzluTop.bolum;
// İlk oran onaylı (Kemal, 7 Aralık 2026): topların kabaca bu kadarı buzlu.
// Öğe sıklığı dilimleri (Kemal, 8 Aralık 2026: müşteri en çok 20, zorluk yeni öğelerden ve hızdan): ilk oran öğenin
// geldiği bölümden; ayar dosyasındaki "dilimler" ileri bölümlerde oranı artırır (DENEME, tasarım belgesi 0.74).
// Oran üreteçten çekilen sayıyı değiştirmez, yalnız sonucu: dilimden önceki bölümlerin dizilimi değişmez.
// Sürekli Mod son dilimi alır (SONSUZ_OGE_NO ile çağrılır).
function dilimliOran(oge: { oran: number; dilimler?: { bolumden: number; oran: number }[] }, no: number): number {
  let o = oge.oran;
  for (const d of oge.dilimler ?? []) if (no >= d.bolumden) o = d.oran;
  return o;
}
export const buzluTopOrani = (no: number): number => dilimliOran(YENI_OGE.buzluTop, no);
export const BUZ_DOKUNUS = 2;
// Sıcak içilenler buzlu gelmez (Kemal, 6 Kasım: "sıcak içilen içeceklere buz olmasın çay gibi kahve gibi").
export const BUZSUZ_URUNLER = ['cay', 'kahve'];

// Gizli top (Çiftlik, 61. bölümden): rengi görünmez ("?"); sütunun en üstüne gelince açılır.
export const GIZLI_TOP_BOLUMU: number = YENI_OGE.gizliTop.bolum;
// İlk oran onaylı (Kemal, 7 Aralık 2026).
export const gizliTopOrani = (no: number): number => dilimliOran(YENI_OGE.gizliTop, no);

// Aceleci müşteri (İskele, 91. bölümden): sabrı kısa; karşılanınca ek puan.
export const ACELECI_BOLUMU: number = YENI_OGE.aceleciMusteri.bolum;
// İlk oran onaylı (Kemal, 7 Aralık 2026): müşterilerin kabaca bu kadarı.
export const aceleciOrani = (no: number): number => dilimliOran(YENI_OGE.aceleciMusteri, no);
export const ACELECI_SABIR_ORANI = 0.6; // onaylı (Kemal, 7 Aralık 2026): sabrı normalin bu kadarı
export const ACELECI_EK_PUAN_ORANI = 0.5; // onaylı (Kemal, 7 Aralık 2026): istediği topların puanının bu kadarı ek

// Kilitli sütun (Merkez, 121. bölümden): bir sütun kilitli başlar; bu kadar müşteri
// karşılanınca açılır.
export const KILITLI_SUTUN_BOLUMU: number = YENI_OGE.kilitliSutun.bolum;
export const KILIT_ACAN_MUSTERI = 1;

// Üç çeşit isteyen müşteri (14. lokasyon, 391. bölümden; Kemal, 30 Kasım 2026: yeni lokasyonların
// her birine bir yeni öğe; adı [Kemal]). İsteği üç farklı çeşide bölünür, her birinden en az bir tane.
// Oran onaylı (Kemal, 7 Aralık 2026).
export const UC_CESIT_BOLUMU: number = YENI_OGE.ucCesitMusteri.bolum;
export const UC_CESIT_ORANI: number = YENI_OGE.ucCesitMusteri.oran; // onaylı (Kemal, 7 Aralık 2026): müşterilerin kabaca bu kadarı

// Kilitli bant yeri (15. lokasyon, 421. bölümden; Kemal, 5 Aralık 2026). Bantta bazı yerler kilitli
// başlar, oraya top konmaz. İki açılma biçimi, farklı bölümlerde: 'musteri' (o kadar müşteri karşılanınca
// kilitlerin hepsi açılır) ve 'tur' (bant her tur döndüğünde bir kilit açılır). Dilimler ayar dosyasında;
// hangi bölümde hangisi ve bütün sayılar onaylı (Kemal, 7 Aralık 2026).
export interface KilitliYer {
  adet: number; // kaç bant yeri kilitli başlar
  acilis: 'musteri' | 'tur';
  musteri: number; // 'musteri' biçiminde kaç müşteri karşılanınca açılır (öbüründe 0)
}
const KILITLI_BANT = YENI_OGE.kilitliBantYeri;
export const KILITLI_BANT_BOLUMU: number = KILITLI_BANT.bolum;
// Bölümün kilitli bant yeri (yoksa null). Sürekli Mod son dilimi alır (SONSUZ_OGE_NO ile çağrılır).
export function kilitliBantYeri(no: number): KilitliYer | null {
  if (no < KILITLI_BANT_BOLUMU || !birlikteAcik(no, 'kilitliBant')) return null;
  let d: (typeof KILITLI_BANT.dilimler)[number] | null = null;
  for (const x of KILITLI_BANT.dilimler) if (no >= x.bolumden) d = x;
  if (!d || d.yer <= 0) return null;
  const acilis = d.acilis === 'tur' ? 'tur' : 'musteri';
  return { adet: d.yer, acilis, musteri: acilis === 'musteri' ? (d.musteri ?? 1) : 0 };
}
// İkinci açılma biçiminin (tur) ilk geldiği bölüm: orada da "Yeni!" penceresi çıkar.
export const KILITLI_BANT_TUR_BOLUMU: number =
  KILITLI_BANT.dilimler.find((x) => x.acilis === 'tur' && x.bolumden >= KILITLI_BANT_BOLUMU)?.bolumden ?? -1;

// Çabuk bozulan ürün (16. lokasyon, 451. bölümden; Kemal, 5 Aralık 2026). Bölümde bir çeşit çabuk
// bozulur: bantta öbür toplardan BOZULAN_BANT_KATI kat hızlı erir; sütunun en üstünde (parlak) beklerken
// de süresi BOZULAN_SUTUN_KATI hızıyla işler, biterse sütunda erir. Süre seçili erime biçiminden gelir
// ("Bozulma yok"ta bozulmaz). O çeşitten istenenin BOZULAN_FAZLA_ORANI kadarı fazladan konur.
// Sayılar onaylı (Kemal, 7 Aralık 2026). Adı [Kemal].
const CABUK_BOZULAN = YENI_OGE.cabukBozulan;
export const CABUK_BOZULAN_BOLUMU: number = CABUK_BOZULAN.bolum;
export const BOZULAN_BANT_KATI: number = CABUK_BOZULAN.bantKati; // onaylı (Kemal, 7 Aralık 2026): bantta 2 kat hızlı
export const BOZULAN_SUTUN_KATI: number = CABUK_BOZULAN.sutunKati; // onaylı (Kemal, 7 Aralık 2026): sütunun üstünde, bantta normal topun hızıyla
export const BOZULAN_FAZLA_ORANI: number = CABUK_BOZULAN.fazlaOrani; // onaylı (Kemal, 7 Aralık 2026): o çeşitte fazladan top payı

// Üçünün birlikteliği (17. lokasyon, 481. bölümden; Kemal, 5 Aralık 2026): yeni öğe yok; Meraklı müşteri,
// kilitli bant yeri ve çabuk bozulan ürün aynı bölümlerde, sırayla. Ayar dosyasında dilimler: her dilimin
// takımları ("ogeler") bölümden bölüme sırayla döner (481–490 ikili, 491'den üçü). Takımda olmayan öğe o
// bölümde gelmez. Dilimden önceki bölümlerde (0–480) bir şey değişmez: öğeler kendi eşikleriyle gelir.
// Sürekli Mod son dilimi alır (SONSUZ_OGE_NO ile çağrılır). Takımlar ve dilimler onaylı (Kemal, 7 Aralık 2026).
export type BirlikteOge = 'ucCesit' | 'kilitliBant' | 'cabukBozulan' | 'yonBant' | 'bagliSutun' | 'siraliSiparis';
const BIRLIKTE: { bolumden: number; ogeler: string[][] }[] = YENI_OGE.birlikte.dilimler;
export const BIRLIKTE_BOLUMU: number = BIRLIKTE[0]?.bolumden ?? Infinity;
// Bölümün öğe takımı (dilimden önce null: eski kural).
export function birlikteTakimi(no: number): BirlikteOge[] | null {
  let d: (typeof BIRLIKTE)[number] | null = null;
  for (const x of BIRLIKTE) if (no >= x.bolumden) d = x;
  if (!d || d.ogeler.length === 0) return null;
  return d.ogeler[(no - d.bolumden) % d.ogeler.length] as BirlikteOge[];
}
// Öğe bu bölümde gelebilir mi (eşiği ayrıca denetlenir). Dilimden önce hep evet.
export function birlikteAcik(no: number, oge: BirlikteOge): boolean {
  const t = birlikteTakimi(no);
  return !t || t.includes(oge);
}

// Yön değiştiren bant (18. lokasyon, 511. bölümden; Kemal, 5 Aralık 2026). Bant belli sayıda tur döndükten
// sonra yön değiştirir; değişmeden YON_UYARI_TURU kadar önce yön oku yanıp söner. Dilimler ayar dosyasında
// ("tur": kaç turda bir); bölümü kuran çözücü bandın yönünü bilmez (sabır ve erime gibi). Sayılar onaylı
// (Kemal, 7 Aralık 2026). Adı [Kemal].
const YON_BANT = YENI_OGE.yonBant;
export const YON_BANT_BOLUMU: number = YON_BANT.bolum;
export const YON_UYARI_TURU: number = YON_BANT.uyariTur; // onaylı (Kemal, 7 Aralık 2026): değişimden kaç tur önce ok yanıp söner
// Bölümde bandın kaç turda bir yön değiştirdiği (yoksa null). Sürekli Mod son dilimi alır (SONSUZ_OGE_NO ile).
export function yonDegisimTuru(no: number): number | null {
  if (no < YON_BANT_BOLUMU || !birlikteAcik(no, 'yonBant')) return null;
  let d: (typeof YON_BANT.dilimler)[number] | null = null;
  for (const x of YON_BANT.dilimler) if (no >= x.bolumden) d = x;
  return d && d.tur > 0 ? d.tur : null;
}

// Bağlı sütunlar (19. lokasyon, 541. bölümden; Kemal, 5 Aralık 2026). Yan yana iki sütun bağlı başlar: birine
// dokununca ikisinin de en üstteki topu banda gider (buz da ikisinde birlikte çatlar). Kilitli sütun bağlı olmaz.
// Belli sayıda müşteri karşılanınca bağ kopar. Bölümü kuran çözücü bağlı sütunu "tek hamlede iki top" diye bilir.
// Dilimler ayar dosyasında; sayılar onaylı (Kemal, 7 Aralık 2026). Adı [Kemal].
const BAGLI_SUTUN = YENI_OGE.bagliSutun;
export const BAGLI_SUTUN_BOLUMU: number = BAGLI_SUTUN.bolum;
// Bölümde bağın kaç müşteri karşılanınca koptuğu (bağlı sütun yoksa null). Sürekli Mod son dilimi alır.
export function bagliSutunMusteri(no: number): number | null {
  if (no < BAGLI_SUTUN_BOLUMU || !birlikteAcik(no, 'bagliSutun')) return null;
  let d: (typeof BAGLI_SUTUN.dilimler)[number] | null = null;
  for (const x of BAGLI_SUTUN.dilimler) if (no >= x.bolumden) d = x;
  return d && d.musteri > 0 ? d.musteri : null;
}

// Sıralı sipariş (20. lokasyon, 571. bölümden; Kemal, 5 Aralık 2026). Birden çok çeşit isteyen bazı müşteriler
// istediklerini sırayla alır: yalnız sıradaki çeşidi alır, öbürü önünden geçer. SIRALI_ORANI: birden çok çeşit
// isteyenlerin kabaca ne kadarı sıralı; SIRALI_UCLU_BOLUMU'ndan önce yalnız iki çeşitliler sıralı olur.
// Bölümü kuran çözücü sırayı bilir. Sayılar onaylı (Kemal, 7 Aralık 2026). Adı [Kemal].
const SIRALI = YENI_OGE.siraliSiparis;
export const SIRALI_BOLUMU: number = SIRALI.bolum;
export const SIRALI_ORANI: number = SIRALI.oran; // onaylı (Kemal, 7 Aralık 2026)
export const SIRALI_UCLU_BOLUMU: number = SIRALI.ucluBolum; // onaylı (Kemal, 7 Aralık 2026)
export function siraliAcik(no: number): boolean {
  return no >= SIRALI_BOLUMU && birlikteAcik(no, 'siraliSiparis');
}

// Mahallenin ilk bölümünde "Yeni!" penceresiyle tanıtılan öğe.
export type YeniOge = 'buzlu' | 'gizli' | 'aceleci' | 'kilitli' | 'uc-cesit' | 'kilitli-bant' | 'kilitli-bant-tur' | 'cabuk-bozulan' | 'yon-bant' | 'bagli-sutun' | 'sirali-siparis';
export function bolumdeTanitilanOge(no: number): YeniOge | null {
  if (no === BUZLU_TOP_BOLUMU) return 'buzlu';
  if (no === GIZLI_TOP_BOLUMU) return 'gizli';
  if (no === ACELECI_BOLUMU) return 'aceleci';
  if (no === KILITLI_SUTUN_BOLUMU) return 'kilitli';
  if (no === UC_CESIT_BOLUMU) return 'uc-cesit';
  if (no === KILITLI_BANT_BOLUMU) return kilitliBantYeri(no)?.acilis === 'tur' ? 'kilitli-bant-tur' : 'kilitli-bant';
  if (no === KILITLI_BANT_TUR_BOLUMU) return 'kilitli-bant-tur';
  if (no === CABUK_BOZULAN_BOLUMU) return 'cabuk-bozulan';
  if (no === YON_BANT_BOLUMU) return 'yon-bant';
  if (no === BAGLI_SUTUN_BOLUMU) return 'bagli-sutun';
  if (no === SIRALI_BOLUMU) return 'sirali-siparis';
  return null;
}

// ---------- Yardımcılar, galibiyet serisi, günlük ödül (Kemal, 5 Kasım 2026 gecesi) ----------
// Kemal'in seçtikleri: beş yardımcı ("Bandı boşalt, Sütunları karıştır, Sabrı durdur,
// Fazla bant yeri, +1 sütun"); başlangıçta her birinden 1; sandıktan, günlük ödülden ve
// galibiyet serisinden kazanılır. Seri: "3 kazançta yardım". Günlük: "7 günlük takvim".
// Sayılar onaylı (Kemal, 7 Aralık 2026).
export const YARDIMCI_IDLERI = ['bant-bosalt', 'karistir', 'sabir-durdur', 'fazla-bant', 'ek-sutun', 'ek-hamle'] as const;
// Alttaki şeritte görünenler; "+5 hamle" yalnız hamle bitince sunulur (Kemal, 9 Kasım).
export const SERITTEKI_YARDIMCILAR = ['bant-bosalt', 'karistir', 'sabir-durdur', 'fazla-bant', 'ek-sutun'] as const;
export type Yardimci = (typeof YARDIMCI_IDLERI)[number];
// Yazılar ne yaptığını söyler (Kemal'in kendi sözleri); süs adı değil.
export const YARDIMCI_ADLARI: Record<Yardimci, string> = {
  'bant-bosalt': 'Bandı boşalt',
  karistir: 'Sütunları karıştır',
  'sabir-durdur': 'Sabrı durdur',
  'fazla-bant': 'Fazla bant yeri',
  'ek-sutun': '+1 sütun',
  'ek-hamle': '+5 hamle',
};
export const BASLANGIC_YARDIMCI = 1; // her birinden
export const SABIR_DURDUR_SN = 30; // onaylı (Kemal, 7 Aralık 2026)
export const FAZLA_BANT_YERI = 2; // onaylı (Kemal, 7 Aralık 2026)
export const BOLUMDE_YARDIMCI_EN_COK = 1; // onaylı (Kemal, 7 Aralık 2026): bir bölümde her yardımcıdan en çok bu kadar

// Galibiyet serisi: art arda kazanılan bölüm sayısına göre sonraki bölümde yardım.
// Kaybedince (ya da yarıda bırakınca) seri sıfırlanır. 0. bölüm sayılmaz.
export function seriYardimi(seri: number): { bant: number; sabir: boolean } {
  if (seri >= 3) return { bant: 2, sabir: true };
  if (seri === 2) return { bant: 1, sabir: true };
  if (seri === 1) return { bant: 1, sabir: false };
  return { bant: 0, sabir: false };
}
export const SERI_YARDIMCI_ARALIGI = 5; // onaylı (Kemal, 7 Aralık 2026): her 5 art arda kazançta 1 yardımcı

// Günlük ödül: 7 günlük takvim; bir gün atlanırsa 1. güne döner, 7. günden sonra yeniden 1.
export type GunlukOdul = 'bir-can' | 'yardimci' | 'sinirsiz' | 'sandik';
export const GUNLUK_ODULLER: GunlukOdul[] = ['bir-can', 'yardimci', 'bir-can', 'yardimci', 'sinirsiz', 'yardimci', 'sandik'];
export const GUNLUK_SINIRSIZ_DK = 30; // onaylı (Kemal, 7 Aralık 2026)

// ---------- Yaşa göre istekler (Kemal, 6 Kasım 2026) ----------
// "Basit bir ihtimaller oyunu ... Herkes dondurma isteyebilir ... yaşlara göre bazı
// ürünler daha çok talep edilir ... herkes her şeyi isteme özgürlüğüne sahip."
// İstekler bölümde aynı kalır; isteğe göre gelen kişinin yaşı değişir: istekte
// yaş grubunun sevdiği bir ürün varsa o gruptan biri YAS_EGILIM_KATI kat daha sık gelir.
// Gruplar Kemal'in onayıyla (6 Kasım). Kat onaylı (Kemal, 7 Aralık 2026).
export type YasGrubu = 'cocuk' | 'genc' | 'yetiskin' | 'yasli';
export const KISI_YAS: Record<number, YasGrubu> = {
  3: 'cocuk', 7: 'cocuk', 14: 'cocuk', 20: 'cocuk',
  1: 'genc', 10: 'genc', 11: 'genc', 13: 'genc', 16: 'genc', 17: 'genc', 19: 'genc',
  4: 'yetiskin', 5: 'yetiskin', 8: 'yetiskin', 9: 'yetiskin', 12: 'yetiskin',
  2: 'yasli', 6: 'yasli', 15: 'yasli', 18: 'yasli', 21: 'yasli',
};
// Müşterinin sesi (Kemal, 22 Aralık 2026; tasarım belgesi 0.99): ayrılırken hangi ses çalar. Kişi numarası resim
// dosyasındaki numara; renk ve desen çeşitleri aynı kişi. KISI_YAS'tan ayrı: 10 ve 13 isteklerde genç, seste çocuk.
// 17 ve 19 resme bakılarak kondu (ekip). Listede olmayan kişide yalnız sipariş sesi çalar.
export type KisiSesi = 'kadin' | 'erkek' | 'cocuk';
export const KISI_SESI: Record<number, KisiSesi> = {
  3: 'cocuk', 7: 'cocuk', 10: 'cocuk', 13: 'cocuk', 14: 'cocuk', 20: 'cocuk',
  1: 'kadin', 4: 'kadin', 6: 'kadin', 9: 'kadin', 11: 'kadin', 12: 'kadin', 16: 'kadin', 18: 'kadin', 19: 'kadin', 21: 'kadin',
  2: 'erkek', 5: 'erkek', 8: 'erkek', 15: 'erkek', 17: 'erkek',
  // 2.0.0'ın üç yeni kişisi (Kemal, 30 Aralık 2026). Yaş grubu verilmedi: KISI_YAS'ta yoklar, eğilimsiz gelirler.
  22: 'erkek', 23: 'kadin', 24: 'erkek',
};
export const YAS_SEVDIKLERI: Record<YasGrubu, string[]> = {
  cocuk: ['muzlu-sut', 'pasta', 'kek', 'profiterol'],
  genc: ['gazoz', 'limonata'],
  yetiskin: ['cay', 'kahve', 'baklava'],
  yasli: ['cay', 'kahve', 'sutlac', 'lokma'],
};
export const YAS_EGILIM_KATI = 2; // onaylı (Kemal, 7 Aralık 2026)

// ---------- Gizli deneme anahtarı (Kemal, 5 Aralık 2026) ----------
// Ayarlar → Hakkında → Sürüm → "Deneme kodu" düğmesiyle sorulan kod (src/deneme.ts). Dört oyunda aynı.
// Kod Kemal'in (13 Aralık 2026; önceden 4 haneli sayıydı). Kaynakta düz yazıyla durur: gerçek bir kilit
// değil. Mağaza derlemesinde (VITE_DENEME_GIRISI=kapali) kullanılmadığı için pakete girmez.
export const DENEME_KODU = 'komuta';

// ---------- Mahalle kilidi (Kemal, 6 Kasım 2026) ----------
// "Diğer mahalleye gitme butonuna kilit koy, toplam bir yıldız sayısını geçmeden
// açılmasın." Seçim: o mahallede 75 yıldız (en çok 90); 0. bölüm sayılmaz. 9 Kasım'dan beri
// toplam yıldızla (aşağıda mahalleAcikMi).
export const MAHALLE_ACMA_YILDIZ: number = AYAR.lokasyon.acmaYildizi;
// Lokasyonların adı ve rengi. Adlar Kemal'in (6–14: Kemal, 1 Aralık 2026, künyeden; 15–17'nin adları
// belgede, lokasyonlar açılınca listeye girer). Adı konmamış lokasyon "Lokasyon N" yazılır.
export const LOKASYONLAR: { ad: string; renk: string; resim?: string }[] = AYAR.lokasyon.liste;
// Lokasyonun ekranda görünen adı. Yer adları çevrilmez; yalnız "Lokasyon N" (adı konmamış) çevrilir.
export function lokasyonAdi(m: number): string {
  const ad = LOKASYONLAR[m % LOKASYONLAR.length]?.ad ?? '';
  const n = /^Lokasyon (\d+)$/.exec(ad);
  return n ? t('Lokasyon {0}', Number(n[1])) : ad;
}
// Bölümün mahallesi (0: Liman; 0. bölüm de Liman).
export function bolumMahallesi(no: number): number {
  return no <= 0 ? 0 : Math.floor((no - 1) / SAYFADA_BOLUM);
}
// Mahallede toplanan yıldız.
export function mahalleYildizi(yildizlar: number[], m: number): number {
  let t = 0;
  for (let no = m * SAYFADA_BOLUM + 1; no <= Math.min(BOLUM_SAYISI, (m + 1) * SAYFADA_BOLUM); no++) t += yildizlar[no - 1] ?? 0;
  return t;
}
// Yıldızlar toplanarak ilerler (Kemal, 9 Kasım: "yıldız kilitlerini toplayarak ilerletelim"):
// m. mahalle (0 = Liman, hep açık) bütün bölümlerden toplam m × MAHALLE_ACMA_YILDIZ yıldızla açılır.
// Bir mahallede fazla toplanan yıldız sonrakine sayılır.
export function toplamYildiz(yildizlar: number[]): number {
  return yildizlar.reduce((a, y) => a + (y > 0 ? y : 0), 0);
}
export function mahalleGereken(m: number): number {
  return m * MAHALLE_ACMA_YILDIZ;
}
export function mahalleAcikMi(yildizlar: number[], m: number): boolean {
  if (denemeAcikMi()) return true; // deneme modunda bütün lokasyonlar açık (src/deneme.ts)
  return toplamYildiz(yildizlar) >= mahalleGereken(m);
}

// ---------- Hamle ve puanlama (Kemal, 9 Kasım 2026) ----------
// "Bölümlerde hamle sayısının hiç önemi yok sürekli bir şeylere basarak da bölüm geçilebiliyor."
// Seçimler: hamleye göre yıldız ("Rahat"), boşa giden top cezası ve hamle sınırı birlikte
// ("Hepsi olur"); sınır hedefin 2 katı, 11. bölümden; hamle bitince "+5 hamle" yardımcısı.
// Hamle: top gönderme ve buz kırma. Yardımcı ve sallanma (bant dolu, kilitli sütun) sayılmaz.
// Sayılar onaylı (Kemal, 7 Aralık 2026).
export const HAMLE_PAY_ORANI = 0.1; // hedef = çözücünün yolu × 1,1 ...
export const HAMLE_PAY_EN_AZ = 2; // ... + 2
// Kemal, 9 Kasım: "3 yıldız almak çok zorlaştı" → "Hedef %15 büyüse yeter gibi".
export const HEDEF_GENISLIGI = 1.05; // Kemal, 9 Kasım: önce "%15 büyüse yeter", sonra "fazla kolay oldu" → %5 (onaylı, Kemal 7 Aralık 2026)
export const HAMLE_IKI_YILDIZ_KATI = 1.5; // hedefin 1,5 katına kadar 2 yıldız; fazlası 1
export const HAMLE_SINIRI_KATI = 2; // sınır = hedef × 2
export const HAMLE_SINIRI_BOLUMU = 11; // sınır bu bölümden itibaren
export const BOSA_TOP_CEZASI = 2; // müşterinin istemediği her gönderiş bu kadar puan götürür
// İsabet yıldızı: boşa giden topun hamleye oranı. Ölçüm (9 Kasım): dikkatli oynayan %10–26,
// rastgele dokunan %35–69; puan cezası ikisini ayıramıyordu (dikkatli oyuncu da kazı yapar).
// %30'a kadar 3 yıldız, %40'a kadar 2, fazlası 1. Onaylı (Kemal, 7 Aralık 2026).
export const ISABET_ESIKLERI = [0.3, 0.4];
export const EK_HAMLE = 5; // "+5 hamle" yardımcısı

// ---------- Para, mağaza, rozetler, kartpostallar (Kemal, 9 Kasım 2026) ----------
// "Toplanan bir para olur onunla alınabilen temalar, arka planlar ..."; para adı [Kemal]
// (ekranda yalnız simge). Kazanma: yıldız, sandık, günlük ödül, rozet; onaylı (Kemal, 7 Aralık 2026). Fiyatlar iki katı (Kemal, 24 Aralık 2026).
export const YILDIZ_PARASI: number = AYAR.para.yildiz; // yeni kazanılan her yıldız
export const SANDIK_PARA: number[] = AYAR.para.sandik; // sandıktan rastgele, bu aralıkta
export const GUNLUK_PARA: number = AYAR.para.gunluk; // günlük ödülün her günü ayrıca
export const GUNLUK_7_PARA: number = AYAR.para.gunluk7; // 7. gün ayrıca
export const YARDIMCI_FIYATI: number = AYAR.magaza.yardimciFiyati;
export const CAN_FIYATI: number = AYAR.magaza.canFiyati;
export const TEMA_FIYATI: number = AYAR.magaza.temaFiyati;
// Renkler (2.0.0; Kemal, 30 Aralık 2026): mağazada üç renk satılır: Krem (başta açık, bedava), Mor ve Koyu mor.
// Görünüşleri stil.css'te (#kok[data-tema="..."]); yeni renk için CSS de gerekir.
export const TEMALAR: string[] = AYAR.magaza.temalar.map((x) => x.id);
export type Tema = string;
export const VARSAYILAN_TEMA: Tema = TEMALAR[0];
// Eski temalar (1.0.x): artık satılmaz, yeni oyuncuya görünmez; sahibi Albüm → Temalar'da görür ve kullanır.
// 'mor' eski başlangıç temasıdır ("Dükkân"); yeni Mor'un kimliği ayrıdır ('renk-mor').
export const ESKI_TEMALAR: string[] = AYAR.magaza.eskiTemalar.map((x) => x.id);
export const ESKI_VARSAYILAN_TEMA: Tema = 'mor';
// Geçişte verilenler: güncellemeden önce kaydı olana yeni Mor hediye; Gece teması olana Koyu mor açık.
export const GECIS_HEDIYE_TEMASI: Tema = 'renk-mor';
export const GECE_KARSILIGI: { eski: Tema; yeni: Tema } = { eski: 'gece', yeni: 'renk-koyu-mor' };
// Ayın teması yalnız başlangıç renginde (Krem) ve eski başlangıç temasında (Dükkân) görünür.
export const AY_TEMALI: Tema[] = [VARSAYILAN_TEMA, ESKI_VARSAYILAN_TEMA];
export const TEMA_ADLARI: Record<Tema, string> = Object.fromEntries([...AYAR.magaza.temalar, ...AYAR.magaza.eskiTemalar].map((x) => [x.id, x.ad]));
// Dondurmacı kızın kostümleri (Kemal, 9 Kasım: "Kızın kostümleri olsun satılan"; "kızlar olsun
// çalışan"). İlki başta açık; resmi gorseller/tezgah/dondurmaci-<id>.webp (ilki dondurmaci.webp).
export const KOSTUMLER: string[] = AYAR.magaza.kostumler.map((x) => x.id);
export type Kostum = string;
export const KOSTUM_ADLARI: Record<Kostum, string> = Object.fromEntries(AYAR.magaza.kostumler.map((x) => [x.id, x.ad]));
export const KOSTUM_FIYATI: number = AYAR.magaza.kostumFiyati;
// Lokasyon kartı açılınca verilen para (Kemal, 9 Kasım: "Lokasyon kartı + ödül"). Onaylı (Kemal, 7 Aralık 2026).
export const KART_PARASI: number = AYAR.para.kart;
// Rozetler (Kemal onayladı, 9 Kasım). Ödül: para; bazılarında yardımcı ya da can.
export type RozetOdulu = { para: number; yardimci?: boolean; can?: boolean };
export const ROZETLER: { id: string; ad: string; odul: RozetOdulu }[] = [
  { id: 'ilk-adim', ad: '0. bölümü bitir', odul: { para: 50 } },
  { id: 'musteri-100', ad: '100 müşteriye hizmet', odul: { para: 100 } },
  { id: 'musteri-1000', ad: '1000 müşteriye hizmet', odul: { para: 200, yardimci: true } },
  { id: 'yildiz3-10', ad: '10 bölüm 3 yıldız', odul: { para: 100 } },
  { id: 'yildiz3-50', ad: '50 bölüm 3 yıldız', odul: { para: 200, can: true } },
  { id: 'seri-5', ad: '5 bölüm üst üste', odul: { para: 100 } },
  { id: 'seri-10', ad: '10 bölüm üst üste', odul: { para: 200, yardimci: true } },
  { id: 'lokasyon-tam', ad: 'Bir lokasyonda bütün yıldızlar', odul: { para: 150 } },
  { id: 'urun-10', ad: '10 ürün aç', odul: { para: 100 } },
  { id: 'urun-hepsi', ad: 'Bütün ürünleri aç', odul: { para: 200, yardimci: true } },
  { id: 'gunluk-7', ad: '7 gün art arda', odul: { para: 150 } },
  { id: 'kusursuz', ad: 'Boşa top göndermeden bitir', odul: { para: 100 } },
];

// Seçili dile çeviri (dil.ts; çeviriler src/ceviri/): ürün, yardımcı, tema, rozet adları ve bozulma yazıları.
for (const u of URUNLER) u.ad = t(u.ad);
for (const y of YARDIMCI_IDLERI) YARDIMCI_ADLARI[y] = t(YARDIMCI_ADLARI[y]);
for (const tm of [...TEMALAR, ...ESKI_TEMALAR]) TEMA_ADLARI[tm] = t(TEMA_ADLARI[tm]);
for (const k of KOSTUMLER) KOSTUM_ADLARI[k] = t(KOSTUM_ADLARI[k]);
for (const r of ROZETLER) r.ad = t(r.ad);
for (const b of ERIME_BICIMLERI) {
  b.yazi = t(b.yazi);
  b.kisa = t(b.kisa);
}
