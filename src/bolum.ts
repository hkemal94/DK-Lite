// Numaralı bölümleri kurar: müşterilerin isteklerini, sütunlardaki görünen
// topları ve ortak saklı sırayı.
//
// Numaralı bölümler (4. paket; Kemal, 22 Ekim: "numaralı bölümler (her biri
// biraz daha zor; kaldığın bölüm ve yıldızlar telefonda saklanır)"):
// - Her bölüm kendi numarasından çıkan sabit bir tohumla kurulur; aynı numara
//   her açılışta aynı dizilimi verir ("elle hazırlanmış" gibi tekrar eder).
// - Zorluk bölüm numarasına göre `ayarlar.ts`'teki tablodan gelir.
// - Kurulan dizilim kazanılabilirlik denetiminden geçmezse aynı tohumun
//   devamından bir sonraki deneme kurulur; o da her açılışta aynıdır.
//
// Ortak saklı yer (Kemal, 22 Ekim: "Saklı toplar ortak bir yerde dursun; bir
// sütun azaldıkça alttan ona gelsin."):
// Bölüm başında her sütunda yalnız görünen kadar top (SUTUNDA_GORUNEN_TOP) durur.
// Geri kalan bütün toplar (fazla toplar dahil) tek bir ortak sırada saklıdır.
// Bir sütundan top gidince ortak sıradaki sıradaki top o sütunun en altına gelir.
// Ortak sıra bitince sütunlar kısalır.
//
// Karıştırma (Kemal, 22 Ekim: "Toplar tek tek karıştırılsın; art arda aynı
// çeşit daha az gelsin"): bütün toplar öbek olmadan tek tek karıştırılır; aynı
// çeşit art arda en çok ORTAK_SIRA_ART_ARDA_EN_COK kez gelir. Sütunlara dizilen
// ilk toplar da bu tek sıranın başıdır (bir kural, bir sıra).
//
// Sütunlarda müşterilerin istediğinden fazla top vardır (FAZLA_TOP_ORANI);
// fazlalar çeşitlere dengeli dağılır. Kazanmak için bütün müşteriler
// karşılanır; artan top kalması sorun değildir.
// Çözücü erimeyi bilmez (erime yokmuş gibi dener).
//
// Ürünler ve iki çeşit isteyen müşteri (Kemal, 29 Ekim soru turu; tasarım
// belgesi 0.14): bölümün ürünleri zorluk tablosundan gelir (dondurma, tatlı,
// içecek). "Çeşit" sayısı URUNLER içindeki sıradır. Tablodaki orana göre bazı
// müşteriler iki farklı çeşit ister; istediği toplam adet iki çeşide bölünür.

import {
  ACELECI_BOLUMU,
  AYNI_ANDA_MUSTERI,
  BASTA_MUSTERI,
  BUZ_DOKUNUS,
  HAMLE_PAY_EN_AZ,
  HEDEF_GENISLIGI,
  HAMLE_PAY_ORANI,
  BUZSUZ_URUNLER,
  BOZULAN_FAZLA_ORANI,
  BUZLU_TOP_BOLUMU,
  CABUK_BOZULAN_BOLUMU,
  GIZLI_TOP_BOLUMU,
  KILIT_ACAN_MUSTERI,
  KILITLI_SUTUN_BOLUMU,
  BOLUM_SAYISI,
  FAZLA_TOP_ORANI,
  ORTAK_SIRA_ART_ARDA_EN_COK,
  SUTUNDA_GORUNEN_TOP,
  TEK_SEFERDE_TOP,
  UC_CESIT_BOLUMU,
  UC_CESIT_ORANI,
  URUNLER,
  SONSUZ_DENEME_SINIRI,
  SONSUZ_OGE_NO,
  GUNLUK_CESIT,
  GUNLUK_ZORLUGU,
  MUSTERI_EN_COK,
  aceleciOrani,
  buzluTopOrani,
  gizliTopOrani,
  bolumZorlugu,
  kilitliBantYeri,
  birlikteAcik,
  birlikteTakimi,
  yonDegisimTuru,
  bagliSutunMusteri,
  siraliAcik,
  SIRALI_BOLUMU,
  SIRALI_ORANI,
  SIRALI_UCLU_BOLUMU,
  sonsuzKolaylikEnCok,
  sonsuzZorlugu,
  urunSirasi,
  type BolumZorlugu,
  type KilitliYer,
} from './ayarlar';
import { gunlukTohum } from './gunlukBolum';
import { ETKINLIK_MUSTERI_ARTIS } from './ayTemasi';

export interface IstekParcasi {
  cesit: number; // ürünün URUNLER içindeki sırası
  adet: number;
}

// Bir müşterinin isteği: bir, iki ya da (391'den) üç çeşit, her birinden birkaç tane.
export interface Istek {
  parcalar: IstekParcasi[];
  // Sıralı sipariş (571'den; tasarım belgesi 0.62): parçaları sırayla alır. Yalnız sıralı müşteride yazılır.
  sirali?: true;
}

// İsteğin toplam adedi.
export function istekAdedi(m: Istek): number {
  return m.parcalar.reduce((a, p) => a + p.adet, 0);
}

export interface Bolum {
  no: number; // bölüm numarası (1'den)
  urunler: number[]; // bölümde gelen ürünler (URUNLER içindeki sıra)
  bantYeri: number;
  musteriler: Istek[]; // geliş sırasıyla
  // Bölüm başında sütunlarda görünen toplar: her sütun alttan üste çeşit sırası;
  // son eleman en üstte (ilk gidecek top). Her sütunda en çok SUTUNDA_GORUNEN_TOP.
  sutunlar: number[][];
  // Ortak saklı sıra: ilk eleman, bir sütundan top gidince ilk gelecek top.
  sakli: number[];
  deneme: number; // kaçıncı denemede kazanılabilir çıktı (1'den)
  // Yeni öğeler (tasarım belgesi 0.33). Sütunlar ve saklı sırayla aynı biçimde:
  // her topun buzu (kalan dokunuş, 0 = buzsuz) ve gizli olup olmadığı.
  sutunOzel: TopOzel[][];
  sakliOzel: TopOzel[];
  aceleci: boolean[]; // müşteriler sırasıyla: sabrı kısa, ek puanlı
  kilitliSutun: number; // kilitli başlayan sütun (-1: yok)
  // Kilitli bant yeri (421'den; tasarım belgesi 0.56). Yalnız olan bölümde yazılır; 0–420'de alan yoktur.
  kilitliYer?: KilitliYer;
  // Çabuk bozulan çeşit (451'den; tasarım belgesi 0.57). Yalnız olan bölümde yazılır; 0–450'de alan yoktur.
  bozulanCesit?: number;
  // Yön değiştiren bant (511'den; tasarım belgesi 0.60): bant kaç turda bir yön değiştirir. Yalnız olan bölümde yazılır.
  yonDegisim?: number;
  // Bağlı sütunlar (541'den; tasarım belgesi 0.61). Yalnız olan bölümde yazılır.
  bagliSutun?: BagliSutun;
  hedefHamle: number; // 3 yıldız için en çok hamle (çözücünün yolu + buz + pay)
  // Yalnız sonsuz bölümlerde (tasarım belgesi 0.50): aşama (1'den) ve kurulamayınca kaç kademe
  // kolaylaştığı. Numaralı bölümlerde bu alanlar yoktur.
  asama?: number;
  kolaylik?: number;
  // Yalnız günlük bölümde (tasarım belgesi 0.55): günün tarihi ("YYYY-AA-GG"). no -1'dir.
  gunluk?: string;
  // Yalnız etkinlik bölümünde (tasarım belgesi 0.63): etkinlik ve kaçıncı bölümü (1'den). no -1'dir.
  etkinlik?: { id: string; sira: number };
}

// Bağlı sütunlar: yan yana iki sütun ve bağın kaç müşteri karşılanınca koptuğu.
export interface BagliSutun {
  sutunlar: [number, number];
  musteri: number;
}

export interface TopOzel {
  buz: number;
  gizli: boolean;
  // Yalnız oyun sırasında: çabuk bozulan topun sütunun üstünde geçirdiği süre (tur). Bölüm verisinde yok.
  yas?: number;
}

type Taslak = Omit<Bolum, 'deneme' | 'sutunOzel' | 'sakliOzel' | 'aceleci' | 'kilitliSutun' | 'kilitliYer' | 'bagliSutun' | 'hedefHamle' | 'asama' | 'kolaylik' | 'gunluk' | 'etkinlik'>;

// Tohumlu rastgele sayı üreteci: aynı tohum her zaman aynı sayıları verir.
type Uretec = () => number; // [0, 1)

function uretecKur(tohum: number): Uretec {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Bölüm numarasından tohum (sabit; değiştirilirse bütün bölümlerin dizilimi değişir).
function bolumTohumu(no: number): number {
  return (Math.imul(no, 2654435761) ^ 0x5d4b11e) >>> 0;
}

function rastgeleTam(r: Uretec, enAz: number, enCok: number): number {
  return enAz + Math.floor(r() * (enCok - enAz + 1));
}

function karistir<T>(r: Uretec, dizi: T[]): T[] {
  for (let i = dizi.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [dizi[i], dizi[j]] = [dizi[j], dizi[i]];
  }
  return dizi;
}

// Topları tek tek karıştırır: her adımda kalan toplardan biri, kalan sayısına
// göre ağırlıklı seçilir; aynı çeşit art arda en çok `enCok` kez gelir.
// Bir çeşit öbürlerine göre çok fazla kalırsa sırası öne alınır ki sonda
// art arda yığılmasın. Kural tutturulamazsa null (bir sonraki deneme kurulur).
function tekTekKaristir(r: Uretec, sayilar: number[], enCok: number): number[] | null {
  const kalan = sayilar.slice();
  let toplam = kalan.reduce((a, b) => a + b, 0);
  const dizi: number[] = [];
  let sonCesit = -1;
  let seri = 0;
  while (toplam > 0) {
    const yasak = seri >= enCok ? sonCesit : -1;
    const adaylar = kalan.map((n, c) => (c !== yasak && n > 0 ? c : -1)).filter((c) => c >= 0);
    if (adaylar.length === 0) return null;
    // Zorunlu: bir çeşit öbürlerinin araya giremeyeceği kadar çoksa önce o.
    let secilen = -1;
    for (const c of adaylar) {
      const obur = toplam - kalan[c];
      if (kalan[c] > enCok * obur) secilen = c;
    }
    if (secilen < 0) {
      const agirlik = adaylar.reduce((a, c) => a + kalan[c], 0);
      let x = r() * agirlik;
      secilen = adaylar[adaylar.length - 1];
      for (const c of adaylar) {
        x -= kalan[c];
        if (x < 0) {
          secilen = c;
          break;
        }
      }
    }
    dizi.push(secilen);
    kalan[secilen]--;
    toplam--;
    seri = secilen === sonCesit ? seri + 1 : 1;
    sonCesit = secilen;
  }
  return dizi;
}

// `ogeNo`: yeni öğe eşiklerinin denetlendiği numara (sonsuzda SONSUZ_OGE_NO); `tanitimNo`: öğenin
// tanıtıldığı bölümse öğe mutlaka görünür (sonsuzda -1).
function bolumTaslagi(no: number, r: Uretec, z: BolumZorlugu = bolumZorlugu(no), ogeNo = no, tanitimNo = no): Taslak | null {
  const urunler = z.urunler.map(urunSirasi);
  const n = urunler.length;
  // Üç çeşit isteyen müşteri (391'den; tasarım belgesi 0.52). Eşikten önce üreteçten fazladan sayı
  // çekilmez: 0–390'ın dizilimi değişmez. Tanıtım bölümünde 2. müşteri mutlaka üç çeşit ister.
  // 481'den (üçünün birlikteliği, tasarım belgesi 0.58): takımda yoksa gelmez; takımdaysa 2. müşteri mutlaka
  // Meraklı (öğe bölümde gerçekten görünsün). Dilimden önce birlikteAcik hep evet, birlikteUc hep hayır.
  const ucAcik = ogeNo >= UC_CESIT_BOLUMU && n >= 3 && birlikteAcik(ogeNo, 'ucCesit');
  const birlikteUc = ucAcik && (birlikteTakimi(ogeNo)?.includes('ucCesit') ?? false);
  const ucZorunlu = tanitimNo === UC_CESIT_BOLUMU || birlikteUc;
  // Sıralı sipariş (571'den; tasarım belgesi 0.62): birden çok çeşit isteyenlerin bir kısmı sıralı. Eşikten önce
  // üreteçten fazladan sayı çekilmez: 0–570'in dizilimi değişmez. Tanıtım bölümünde 1. müşteri mutlaka iki
  // çeşitli ve sıralı (2. müşteri Meraklı olabilir; Meraklı ancak SIRALI_UCLU_BOLUMU'ndan sonra sıralı olur).
  const siraliVar = siraliAcik(ogeNo);
  const siraliZorunlu = tanitimNo === SIRALI_BOLUMU;
  const ucluSirali = ogeNo >= SIRALI_UCLU_BOLUMU;
  // Müşteriler: art arda gelen iki müşterinin ilk istediği çeşit aynı olmaz.
  const musteriler: Istek[] = [];
  for (let i = 0; i < z.musteri; i++) {
    let k = rastgeleTam(r, 0, n - 1);
    while (i > 0 && n > 1 && urunler[k] === musteriler[i - 1].parcalar[0].cesit) {
      k = rastgeleTam(r, 0, n - 1);
    }
    const adet = rastgeleTam(r, z.istekEnAz, z.istekEnCok);
    if (ucAcik && adet >= 3 && ((ucZorunlu && i === 1) || (!(siraliZorunlu && i === 0) && r() < UC_CESIT_ORANI))) {
      // Üç çeşit: toplam adet üçe bölünür, her birinden en az bir tane.
      let k2 = rastgeleTam(r, 0, n - 1);
      while (k2 === k) k2 = rastgeleTam(r, 0, n - 1);
      let k3 = rastgeleTam(r, 0, n - 1);
      while (k3 === k || k3 === k2) k3 = rastgeleTam(r, 0, n - 1);
      const ilk = rastgeleTam(r, 1, adet - 2);
      const ikinci = rastgeleTam(r, 1, adet - ilk - 1);
      musteriler.push({
        parcalar: [
          { cesit: urunler[k], adet: ilk },
          { cesit: urunler[k2], adet: ikinci },
          { cesit: urunler[k3], adet: adet - ilk - ikinci },
        ],
      });
    } else if (n > 1 && adet >= 2 && ((siraliZorunlu && i === 0) || r() < z.ikiCesitOrani)) {
      // İki çeşit: toplam adet ikiye bölünür, her birinden en az bir tane.
      let k2 = rastgeleTam(r, 0, n - 1);
      while (k2 === k) k2 = rastgeleTam(r, 0, n - 1);
      const ilk = rastgeleTam(r, 1, adet - 1);
      musteriler.push({ parcalar: [{ cesit: urunler[k], adet: ilk }, { cesit: urunler[k2], adet: adet - ilk }] });
    } else {
      musteriler.push({ parcalar: [{ cesit: urunler[k], adet }] });
    }
    const m = musteriler[i];
    if (siraliVar && m.parcalar.length > 1 && (m.parcalar.length === 2 || ucluSirali)) {
      if ((siraliZorunlu && i === 0) || r() < SIRALI_ORANI) m.sirali = true;
    }
  }

  const toplamlar = new Array(URUNLER.length).fill(0);
  for (const m of musteriler) for (const p of m.parcalar) toplamlar[p.cesit] += p.adet;
  // Çabuk bozulan çeşit (451'den; tasarım belgesi 0.57): istenen çeşitlerden biri; o çeşitten istenenin
  // BOZULAN_FAZLA_ORANI kadarı fazladan konur (eriyen topların yerine). Eşikten önce üreteçten sayı
  // çekilmez: 0–450'nin dizilimi değişmez.
  let bozulanCesit = -1;
  if (ogeNo >= CABUK_BOZULAN_BOLUMU && birlikteAcik(ogeNo, 'cabukBozulan')) {
    const istenen = urunler.filter((c) => toplamlar[c] > 0);
    bozulanCesit = istenen[rastgeleTam(r, 0, istenen.length - 1)];
  }
  // Fazla toplar: istenen toplamın FAZLA_TOP_ORANI kadarı, çeşitlere eşit;
  // eşit bölünmeyen artık rastgele çeşitlere birer birer.
  const istenenToplam = toplamlar.reduce((a, b) => a + b, 0);
  const fazla = Math.round(istenenToplam * Math.max(0, FAZLA_TOP_ORANI));
  // Çabuk bozulan çeşidin payı fazla toplardan ayrılır (toplam top sayısı değişmez; bölüm kurma hızlı kalır).
  const bozulanEk = bozulanCesit >= 0 ? Math.min(fazla, Math.ceil(toplamlar[bozulanCesit] * Math.max(0, BOZULAN_FAZLA_ORANI))) : 0;
  const fazlaSiralama = karistir(r, urunler.slice());
  for (let k = 0; k < fazla - bozulanEk; k++) toplamlar[fazlaSiralama[k % n]]++;
  if (bozulanEk > 0) toplamlar[bozulanCesit] += bozulanEk;

  // Bütün toplar tek bir sıraya tek tek karıştırılır. Baştan her sütuna
  // görünen kadar top verilir; kalanı ortak saklı sıradır.
  const dizi = tekTekKaristir(r, toplamlar, Math.max(1, ORTAK_SIRA_ART_ARDA_EN_COK));
  if (!dizi) return null;
  const sutunlar: number[][] = [];
  let k = 0;
  for (let s = 0; s < z.sutun; s++) {
    const boy = Math.min(Math.max(1, SUTUNDA_GORUNEN_TOP), dizi.length - k);
    sutunlar.push(dizi.slice(k, k + boy));
    k += boy;
  }
  return { no, urunler, bantYeri: z.bantYeri, musteriler, sutunlar, sakli: dizi.slice(k), ...(bozulanCesit >= 0 ? { bozulanCesit } : {}) };
}

// En üstteki aynı çeşitlerin sayısı.
export function ustObekBoyu(sutun: number[]): number {
  if (sutun.length === 0) return 0;
  const ust = sutun[sutun.length - 1];
  let n = 0;
  for (let i = sutun.length - 1; i >= 0 && sutun[i] === ust; i--) n++;
  return n;
}

// Bir gönderişte bu sütundan banda gidecek top sayısı (bantta yer varsa).
// En üstteki aynı çeşitlerden en çok TEK_SEFERDE_TOP kadarı gider.
export function gidecekTopSayisi(sutun: number[]): number {
  return Math.min(ustObekBoyu(sutun), Math.max(1, TEK_SEFERDE_TOP));
}

// Çözücünün bir bölümde en çok kaç durum deneyeceği. Aşılırsa dizilim
// "kazanılamaz" sayılır ve bir sonraki deneme kurulur (bölüm kurma hızlı kalsın diye).
// Saate bağlı değildir; her açılışta aynı sonucu verir.
const COZUCU_SINIRI = 20000;

// Basit çözücü: bant bir torba gibi düşünülür; bantta istenen çeşit varsa
// görünen müşteri hemen alır. Oyuncunun her hamlesi denenir.
// Ortak saklı sıra sabit olduğu için her gönderişte sıradaki saklı top o
// sütunun en altına girer; çözücü de böyle dener.
// Kazanma: bütün müşteriler karşılandı (bantta ya da sütunda artan top olabilir).
// Ekranda müşteri yerleri hep dolu sayılır: erime yokken oyuncu bekleyerek
// yerlerin dolmasını sağlayabilir, bu yüzden bu varsayım oyuncunun elindedir.
// Kilitli bant yeri (tasarım belgesi 0.56): 'musteri' biçiminde kilitli yerler o kadar müşteri
// karşılanana dek bandın yerinden düşülür. 'tur' biçiminde düşülmez: bant kendiliğinden döner, oyuncu
// bekleyerek bütün kilitleri açabilir (yukarıdaki bekleme varsayımı gibi).
// Bağlı sütunlar (tasarım belgesi 0.61): bağ kopana dek bağlı sütunlardan birine dokunmak ikisinin de en üstteki
// topunu (önce dokunulan, sonra eşi; bantta yer kaldıkça) gönderir; her birinin yerine ortak sıradan top gelir.
export function kazanilabilirMi(bolum: Taslak, kilitliSutun = -1, kilitliYer: KilitliYer | null = null, bagli: BagliSutun | null = null): boolean {
  return cozumHamlesi(bolum, kilitliSutun, kilitliYer, bagli) !== null;
}

// Çözücünün bulduğu kazanma yolunun hamle sayısı (bulamazsa null). Bu yol en kısa
// olmak zorunda değil; hedef hamle bundan hesaplanır (tasarım belgesi 0.37).
export function cozumHamlesi(bolum: Taslak, kilitliSutun = -1, kilitliYer: KilitliYer | null = null, bagli: BagliSutun | null = null): number | null {
  let bulunan: number | null = null;
  const gorulen = new Set<string>();
  const { musteriler, sakli, bantYeri } = bolum;
  let denenen = 0;

  function ara(
    sutunlar: number[][],
    sakliSira: number, // ortak sıradan sıradaki topun yeri
    bant: number[],
    gorunen: { cesit: number; kalan: number; sirali?: boolean }[][], // her müşterinin kalan istek parçaları
    siradaki: number,
    derinlik: number,
  ): boolean {
    // Bantta olanı müşterilere ver; biten gider, sıradaki gelir.
    bant = bant.slice();
    gorunen = gorunen.map((m) => m.map((g) => ({ ...g })));
    let degisti = true;
    while (degisti) {
      degisti = false;
      for (const m of gorunen) {
        for (const g of m) {
          const al = Math.min(g.kalan, bant[g.cesit]);
          if (al > 0) {
            g.kalan -= al;
            bant[g.cesit] -= al;
            degisti = true;
          }
          // Sıralı müşteri (0.62): sıradaki çeşit bitmeden sonrakini almaz.
          if (g.sirali && g.kalan > 0) break;
        }
      }
      const kalanlar = gorunen.filter((m) => m.some((g) => g.kalan > 0));
      while (kalanlar.length < AYNI_ANDA_MUSTERI && siradaki < musteriler.length) {
        const m = musteriler[siradaki++];
        kalanlar.push(m.parcalar.map((p) => (m.sirali ? { cesit: p.cesit, kalan: p.adet, sirali: true } : { cesit: p.cesit, kalan: p.adet })));
        degisti = true;
      }
      gorunen = kalanlar;
    }
    if (gorunen.length === 0) {
      bulunan = derinlik;
      return true;
    }

    const anahtar = sutunlar.map((s) => s.join('.')).join(',') + '|' + sakliSira + '|' +
      bant.join(',') + '|' + gorunen.map((m) => m.map((g) => g.cesit + ':' + g.kalan + (g.sirali ? 's' : '')).join('+')).join(',') + '|' + siradaki;
    if (gorulen.has(anahtar)) return false;
    gorulen.add(anahtar);
    if (++denenen > COZUCU_SINIRI) return false;

    const bantta = bant.reduce((a, b) => a + b, 0);
    const karsilanan = siradaki - gorunen.length;
    const kapali = kilitliYer && kilitliYer.acilis === 'musteri' && karsilanan < kilitliYer.musteri ? kilitliYer.adet : 0;
    const bos = bantYeri - kapali - bantta;
    if (bos <= 0) return false;

    // Önce görünen müşterilerin istediği üst topları dener (yalnız hız için;
    // her hamle yine denenir).
    const ihtiyac = new Array(bant.length).fill(0);
    for (const m of gorunen) for (const g of m) ihtiyac[g.cesit] += g.kalan;
    const sira = sutunlar
      .map((s, i) => ({ i, puan: s.length ? ihtiyac[s[s.length - 1]] : -1 }))
      .filter((x) => x.puan >= 0)
      .sort((a, b) => b.puan - a.puan);

    // Kilitli sütun: KILIT_ACAN_MUSTERI kadar müşteri karşılanana dek dokunulamaz.
    const kilitAcik = karsilanan >= KILIT_ACAN_MUSTERI;
    // Bağlı sütunun eşi (bağ kopmadıysa; yoksa -1).
    const bagVar = bagli !== null && karsilanan < bagli.musteri;
    const esi = (s: number) => (!bagVar ? -1 : s === bagli!.sutunlar[0] ? bagli!.sutunlar[1] : s === bagli!.sutunlar[1] ? bagli!.sutunlar[0] : -1);
    for (const { i: s } of sira) {
      if (s === kilitliSutun && !kilitAcik) continue;
      const yeniSutunlar = sutunlar.slice();
      const yeniBant = bant.slice();
      let yeniSira = sakliSira;
      let yer = bos;
      const es = esi(s);
      for (const c of es >= 0 ? [s, es] : [s]) {
        const sutun = yeniSutunlar[c];
        if (sutun.length === 0 || yer <= 0) continue;
        const giden = Math.min(gidecekTopSayisi(sutun), yer);
        yer -= giden;
        const yeniSutun = sutun.slice(0, sutun.length - giden);
        yeniBant[sutun[sutun.length - 1]] += giden;
        // Giden her topun yerine ortak sıradan biri alta girer (sıra bittiyse sütun kısalır).
        const gelen: number[] = [];
        for (let k = 0; k < giden && yeniSira < sakli.length; k++) gelen.push(sakli[yeniSira++]);
        yeniSutunlar[c] = gelen.reverse().concat(yeniSutun);
      }
      if (ara(yeniSutunlar, yeniSira, yeniBant, gorunen, siradaki, derinlik + 1)) return true;
    }
    return false;
  }

  ara(
    bolum.sutunlar.map((s) => s.slice()),
    0,
    new Array(URUNLER.length).fill(0),
    [],
    0,
    0,
  );
  return bulunan;
}

// Kilitli bant yeri bandı fazla daraltmasın: kilitler açılmadan en az bu kadar yer açık kalır
// (onaylı, Kemal 7 Aralık 2026). Dar bantlı bölümde (zor, çok zor) kilit sayısı buna göre azalır.
const KILITSIZ_EN_AZ_YER = 4;
function kilitSinirla(k: KilitliYer | null, bantYeri: number): KilitliYer | null {
  if (!k) return null;
  const adet = Math.min(k.adet, bantYeri - KILITSIZ_EN_AZ_YER);
  return adet > 0 ? { ...k, adet } : null;
}

// Bağlı sütunlar (tasarım belgesi 0.61): yan yana iki sütun, ikisi de kilitli sütun değil. Hangi ikili olduğu
// bölüm numarasından (sonsuzda aşamadan) gelir; üreteçten sayı çekilmez (0–540'ın dizilimi değişmez).
function bagliSutunKur(ogeNo: number, sutunSayisi: number, kilitliSutun: number, sira: number): BagliSutun | null {
  const musteri = bagliSutunMusteri(ogeNo);
  if (!musteri) return null;
  const adaylar: [number, number][] = [];
  for (let i = 0; i + 1 < sutunSayisi; i++) if (i !== kilitliSutun && i + 1 !== kilitliSutun) adaylar.push([i, i + 1]);
  return adaylar.length ? { sutunlar: adaylar[Math.abs(sira) % adaylar.length], musteri } : null;
}

// Kurulan bölümler bellekte tutulur (aynı bölüm ikinci kez hemen açılsın).
const kurulanlar = new Map<number, Bolum>();

// Kazanma yolu bulunan taslaktan bölümü tamamlar: yeni öğeler (buz, gizli, aceleci) ve 3 yıldız
// hedefi. `ogeNo`: öğe eşiklerinin denetlendiği numara; `tanitimNo`: öğenin tanıtıldığı bölümse
// öğe mutlaka görünür (sonsuz bölümlerde tanıtım yok: -1). `o` öğe üretecidir; sırası değişmez.
function bolumuTamamla(b: Taslak, yol: number, o: Uretec, deneme: number, kilitliSutun: number, ogeNo: number, tanitimNo: number, kilitliYer: KilitliYer | null = null, bagli: BagliSutun | null = null): Bolum {
  const buzOlur = (c: number) => !BUZSUZ_URUNLER.includes(URUNLER[c].id);
  // Oranlar bölüme göre (tasarım belgesi 0.74: ileri bölümlerde öğeler daha sık).
  const buzOrani = buzluTopOrani(ogeNo);
  const gizliOrani = gizliTopOrani(ogeNo);
  const aceleOrani = aceleciOrani(ogeNo);
  const ozel = (c: number): TopOzel => ({
    buz: ogeNo >= BUZLU_TOP_BOLUMU && o() < buzOrani && buzOlur(c) ? BUZ_DOKUNUS : 0,
    gizli: ogeNo >= GIZLI_TOP_BOLUMU && o() < gizliOrani,
  });
  const bolum: Bolum = {
    ...b,
    deneme,
    sutunOzel: b.sutunlar.map((s) => s.map((c) => ozel(c))),
    sakliOzel: b.sakli.map((c) => ozel(c)),
    aceleci: b.musteriler.map(() => ogeNo >= ACELECI_BOLUMU && o() < aceleOrani),
    kilitliSutun,
    ...(kilitliYer ? { kilitliYer } : {}),
    ...(bagli ? { bagliSutun: bagli } : {}),
    hedefHamle: 0,
  };
  // Tanıtım bölümünde öğe mutlaka görünsün: en az bir tane (sütunda görünen bir top).
  // Buzlu: ilk sütunun en üstündeki top (oyuncu hemen dener).
  if (tanitimNo === BUZLU_TOP_BOLUMU) {
    const s = bolum.sutunlar.findIndex((sut) => sut.length > 0 && buzOlur(sut[sut.length - 1]));
    if (s >= 0) bolum.sutunOzel[s][bolum.sutunOzel[s].length - 1].buz = BUZ_DOKUNUS;
  }
  if (tanitimNo === GIZLI_TOP_BOLUMU && !bolum.sutunOzel.some((s) => s.slice(0, -1).some((t) => t.gizli))) bolum.sutunOzel[1][0].gizli = true;
  if (tanitimNo === ACELECI_BOLUMU && !bolum.aceleci.slice(0, 3).some((a) => a)) bolum.aceleci[1] = true;
  // Çabuk bozulan ürünün tanıtımı: en üstteki halkalı top buzsuz ve açık görünür (yukarıdaki sütunda).
  if (tanitimNo === CABUK_BOZULAN_BOLUMU) {
    bolum.sutunlar.forEach((s, i) => {
      if (i === kilitliSutun || s.length === 0 || s[s.length - 1] !== bolum.bozulanCesit) return;
      const ust = bolum.sutunOzel[i][s.length - 1];
      ust.buz = 0;
      ust.gizli = false;
    });
  }
  // Hedef hamle: çözücünün yolu + buz kırma dokunuşları + pay (rahat ayar; onaylı, Kemal 7 Aralık 2026).
  const buzDokunus = [...bolum.sutunOzel.flat(), ...bolum.sakliOzel].reduce((a, t) => a + t.buz, 0);
  bolum.hedefHamle = Math.ceil((yol + buzDokunus) * (1 + HAMLE_PAY_ORANI) * HEDEF_GENISLIGI) + HAMLE_PAY_EN_AZ;
  return bolum;
}

// İlk bölümlerde açılış (Kemal, 19 Aralık 2026; tasarım belgesi 0.98): 1.–ILK_TEPE_BOLUMU. bölümlerde bölüm başında
// ilk müşterilerin (bölüm her zaman en az BASTA_MUSTERI.enAz müşteriyle açılır) istediği çeşitlerden biri mutlaka
// bir sütunun tepesinde (banda gidecek ilk top) durur; tutmayan deneme geçilir, sıradaki kurulur (çözücü yine dener).
// Her bölümün kendi tohumu olduğu için ILK_TEPE_BOLUMU'ndan sonraki bölümlerin dizilimi değişmez.
export const ILK_TEPE_BOLUMU = 10;
export const ILK_TEPE_MUSTERI = BASTA_MUSTERI.enAz;
export function ilkTepeTutuyorMu(b: Taslak, kilitliSutun = -1): boolean {
  const istenen = new Set(b.musteriler.slice(0, ILK_TEPE_MUSTERI).flatMap((m) => m.parcalar.map((p) => p.cesit)));
  return b.sutunlar.some((s, i) => i !== kilitliSutun && s.length > 0 && istenen.has(s[s.length - 1]));
}

// Bölüm numarasına göre kazanılabilir bölümü kurar. Aynı numara her zaman
// aynı dizilimi verir: tohum numaradan gelir, geçmeyen denemeden sonra aynı
// üretecin devamıyla bir sonraki deneme kurulur.
export function bolumKur(no: number): Bolum {
  no = Math.min(Math.max(0, Math.floor(no)), BOLUM_SAYISI);
  const hazir = kurulanlar.get(no);
  if (hazir) return hazir;
  const r = uretecKur(bolumTohumu(no));
  // Yeni öğeler ayrı bir üreteçten: eski bölümlerin dizilimi değişmesin.
  const o = uretecKur(bolumTohumu(no) ^ 0x9e3779b9);
  const sutunSayisi = bolumZorlugu(no).sutun;
  const kilitliSutun = no >= KILITLI_SUTUN_BOLUMU ? rastgeleTam(o, 0, sutunSayisi - 1) : -1;
  // Kilitli bant yeri üreteçten sayı çekmez: 0–420'nin dizilimi değişmez.
  const kilitliYer = kilitSinirla(kilitliBantYeri(no), bolumZorlugu(no).bantYeri);
  const bagli = bagliSutunKur(no, sutunSayisi, kilitliSutun, no);
  for (let deneme = 1; ; deneme++) {
    let b = bolumTaslagi(no, r);
    // Çabuk bozulan ürünün tanıtım bölümünde (451; Kemal, 5 Aralık 2026) halkalı top baştan açık bir
    // sütunun en üstünde dursun: öyle değilse bu deneme geçilir. Yalnız 451'i etkiler.
    if (b && no === CABUK_BOZULAN_BOLUMU && !b.sutunlar.some((s, i) => i !== kilitliSutun && s.length > 0 && s[s.length - 1] === b!.bozulanCesit)) b = null;
    // İlk bölümlerde ilk müşterilerin istediği çeşitlerden biri bir sütunun tepesinde olmalı (tasarım belgesi 0.98).
    if (b && no >= 1 && no <= ILK_TEPE_BOLUMU && !ilkTepeTutuyorMu(b, kilitliSutun)) b = null;
    const yol = b ? cozumHamlesi(b, kilitliSutun, kilitliYer, bagli) : null;
    if (b && yol !== null) {
      const bolum = bolumuTamamla(b, yol, o, deneme, kilitliSutun, no, no, kilitliYer, bagli);
      // Yön değiştiren bant üreteçten sayı çekmez (çözücü bandın yönünü bilmez): 0–510'un dizilimi değişmez.
      const yon = yonDegisimTuru(no);
      if (yon) bolum.yonDegisim = yon;
      kurulanlar.set(no, bolum);
      return bolum;
    }
  }
}

// ---------- Sonsuz bölümler (tasarım belgesi 0.50; Kemal, 16 Kasım 2026) ----------
// Numaralı bölümlerle aynı yol: taslak kurulur, çözücü kazanma yolu bulamazsa atılır, sıradaki
// deneme kurulur; oyuncuya yalnız kazanma yolu bulunmuş dizilim gelir. Tohum serinin tohumundan
// ve aşamadan çıkar: her seri yeni dizilimle başlar, seri içinde her aşama farklıdır, uygulama
// kapanıp açılınca aynı aşama aynı dizilimle gelir. Bir kademede SONSUZ_DENEME_SINIRI denemede
// yol bulunamazsa bölüm bir kademe kolay kurulur (sonsuza kadar beklenmesin diye).
const sonsuzKurulanlar = new Map<string, Bolum>();

export function sonsuzBolumKur(asama: number, seriTohumu: number): Bolum {
  asama = Math.max(1, Math.floor(asama));
  const anahtar = `${seriTohumu >>> 0}:${asama}`;
  const hazir = sonsuzKurulanlar.get(anahtar);
  if (hazir) return hazir;
  const tohum = (bolumTohumu(asama) ^ Math.imul(seriTohumu >>> 0, 0x85ebca6b)) >>> 0;
  const r = uretecKur(tohum);
  const o = uretecKur(tohum ^ 0x9e3779b9);
  // Ürünlerin dönüşüm sırası: seriden bir başlangıç + aşama (seri içinde ürünler sırayla döner).
  const donus = ((seriTohumu >>> 0) % 997) + asama;
  let kolaylik = 0;
  let z = sonsuzZorlugu(asama, donus, kolaylik);
  const kilitliSutun = rastgeleTam(o, 0, z.sutun - 1);
  let kilitliYer = kilitSinirla(kilitliBantYeri(SONSUZ_OGE_NO), z.bantYeri);
  const bagli = bagliSutunKur(SONSUZ_OGE_NO, z.sutun, kilitliSutun, asama);
  const enCok = sonsuzKolaylikEnCok(asama);
  for (let deneme = 1, buKademede = 0; ; deneme++, buKademede++) {
    if (buKademede >= Math.max(1, SONSUZ_DENEME_SINIRI) && kolaylik < enCok) {
      kolaylik++;
      z = sonsuzZorlugu(asama, donus, kolaylik);
      kilitliYer = kilitSinirla(kilitliBantYeri(SONSUZ_OGE_NO), z.bantYeri);
      buKademede = 0;
    }
    const b = bolumTaslagi(asama, r, z, SONSUZ_OGE_NO, -1);
    const yol = b ? cozumHamlesi(b, kilitliSutun, kilitliYer, bagli) : null;
    if (b && yol !== null) {
      const bolum = bolumuTamamla(b, yol, o, deneme, kilitliSutun, SONSUZ_OGE_NO, -1, kilitliYer, bagli);
      bolum.asama = asama;
      bolum.kolaylik = kolaylik;
      const yon = yonDegisimTuru(SONSUZ_OGE_NO);
      if (yon) bolum.yonDegisim = yon;
      if (sonsuzKurulanlar.size > 20) sonsuzKurulanlar.clear();
      sonsuzKurulanlar.set(anahtar, bolum);
      return bolum;
    }
  }
}

// ---------- Günlük bölüm (tasarım belgesi 0.55; Kemal, 1 Aralık 2026) ----------
// Sürekli Mod'daki yol: taslak kurulur, çözücü kazanma yolu bulamazsa atılır, sıradaki deneme kurulur;
// oyuncuya yalnız kazanma yolu bulunmuş dizilim gelir. Tohum tarihten çıkar: aynı gün herkese aynı
// bulmaca (sütunlar, saklı sıra, müşterilerin istekleri; "1. çeşit, 2. çeşit…"). Zorluk tek ve sabit
// (ayar dosyası "gunluk"). Bulmaca sabit sıradaki ilk çeşitlerle kurulur, sonra her çeşit oyuncunun
// açtığı ürünlerden birine eşlenir (seçim de tarihten); çözücü ürünü değil yalnız çeşidi bildiği için
// eşlenen bölüm aynı yolla kazanılır. Yeni öğe yok (buz, gizli, aceleci, kilitli sütun, üç çeşit, kilitli bant yeri).
const gunlukKurulanlar = new Map<string, Bolum>();

// Etkinlik ayındaki gün (tasarım belgesi 0.63; Kemal, 5 Aralık 2026): `etkinlikUrunu` verilirse günün bölümü
// o günün etkinlik bölümü olur: bulmaca aynı (tohum, sütunlar, saklı sıra, istekler), yalnız çeşitlerden biri
// etkinliğin ürünü (oyuncu açmamış olsa da). Hangi çeşit olduğu tarihten. Takvim, yıldız ve pul aynı.
export function gunlukBolumKur(tarih: string, acikUrunler: string[], etkinlikUrunu = ''): Bolum {
  const n = Math.min(GUNLUK_CESIT, acikUrunler.length, URUNLER.length);
  const tohum = gunlukTohum(tarih);
  // Hangi açık ürün hangi çeşide düşer: tarihten karıştırılır.
  const secim = karistir(uretecKur(tohum ^ 0x51ed270b), acikUrunler.slice()).slice(0, n).map(urunSirasi);
  if (etkinlikUrunu && n > 0) {
    const u = urunSirasi(etkinlikUrunu);
    if (!secim.includes(u)) secim[tohum % n] = u;
  }
  const anahtar = `${tarih}|${secim.join('.')}`;
  const hazir = gunlukKurulanlar.get(anahtar);
  if (hazir) return hazir;
  const r = uretecKur(tohum);
  const o = uretecKur(tohum ^ 0x9e3779b9);
  // Bulmaca hep aynı ilk n çeşitle kurulur (ürün listesi değişse de bulmaca değişmesin).
  const z: BolumZorlugu = { ...GUNLUK_ZORLUGU, urunler: URUNLER.slice(0, n).map((u) => u.id) };
  for (let deneme = 1; ; deneme++) {
    const b = bolumTaslagi(-1, r, z, 0, -1);
    const yol = b ? cozumHamlesi(b, -1) : null;
    if (b && yol !== null) {
      const es = (c: number) => secim[c] ?? c;
      const eslenmis: Taslak = {
        ...b,
        urunler: b.urunler.map(es),
        musteriler: b.musteriler.map((m) => ({ parcalar: m.parcalar.map((p) => ({ cesit: es(p.cesit), adet: p.adet })) })),
        sutunlar: b.sutunlar.map((s) => s.map(es)),
        sakli: b.sakli.map(es),
      };
      const bolum = bolumuTamamla(eslenmis, yol, o, deneme, -1, 0, -1);
      bolum.gunluk = tarih;
      if (gunlukKurulanlar.size > 20) gunlukKurulanlar.clear();
      gunlukKurulanlar.set(anahtar, bolum);
      return bolum;
    }
  }
}

// ---------- Etkinlik bölümleri (tasarım belgesi 0.63; Kemal, 5 Aralık 2026) ----------
// Ayrı kısa bölüm dizisi, etkinliğin ürünüyle. Günlük bölümün yolu: tohum etkinlikten ve sıradan (herkese
// aynı), taslak kurulur, çözücü kazanma yolu bulamazsa sıradaki deneme. Zorluk günlük bölümün ayarı,
// her bölümde ETKINLIK_MUSTERI_ARTIS kadar fazla müşteri (onaylı, Kemal 7 Aralık 2026). Çeşitlerden biri her bölümde etkinliğin
// ürünü, öbürleri oyuncunun açtığı ürünlerden. Yeni öğe yok (günlük bölüm gibi sade bulmaca).
const etkinlikKurulanlar = new Map<string, Bolum>();

export function etkinlikBolumKur(id: string, sira: number, acikUrunler: string[], urun: string): Bolum {
  sira = Math.max(1, Math.floor(sira));
  const urunNo = urunSirasi(urun);
  const digerleri = acikUrunler.filter((x) => x !== urun);
  const n = Math.min(GUNLUK_CESIT, digerleri.length + 1, URUNLER.length);
  const tohum = gunlukTohum(`${id}#${sira}`);
  const secim = karistir(uretecKur(tohum ^ 0x51ed270b), digerleri).slice(0, n - 1).map(urunSirasi);
  secim.splice(tohum % n, 0, urunNo);
  const anahtar = `${id}#${sira}|${secim.join('.')}`;
  const hazir = etkinlikKurulanlar.get(anahtar);
  if (hazir) return hazir;
  const r = uretecKur(tohum);
  const o = uretecKur(tohum ^ 0x9e3779b9);
  const z: BolumZorlugu = {
    ...GUNLUK_ZORLUGU,
    musteri: Math.min(MUSTERI_EN_COK, GUNLUK_ZORLUGU.musteri + (sira - 1) * ETKINLIK_MUSTERI_ARTIS),
    urunler: URUNLER.slice(0, n).map((u) => u.id),
  };
  for (let deneme = 1; ; deneme++) {
    const b = bolumTaslagi(-1, r, z, 0, -1);
    const yol = b ? cozumHamlesi(b, -1) : null;
    if (b && yol !== null) {
      const es = (c: number) => secim[c] ?? c;
      const eslenmis: Taslak = {
        ...b,
        urunler: b.urunler.map(es),
        musteriler: b.musteriler.map((m) => ({ parcalar: m.parcalar.map((p) => ({ cesit: es(p.cesit), adet: p.adet })) })),
        sutunlar: b.sutunlar.map((s) => s.map(es)),
        sakli: b.sakli.map(es),
      };
      const bolum = bolumuTamamla(eslenmis, yol, o, deneme, -1, 0, -1);
      bolum.etkinlik = { id, sira };
      if (etkinlikKurulanlar.size > 20) etkinlikKurulanlar.clear();
      etkinlikKurulanlar.set(anahtar, bolum);
      return bolum;
    }
  }
}
