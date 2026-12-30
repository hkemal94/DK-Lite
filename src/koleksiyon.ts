// Para, mağaza, rozetler ve sayaçlar (tasarım belgesi 0.39). Telefonda saklanır.
import { BOLUM_SAYISI, ESKI_TEMALAR, ESKI_VARSAYILAN_TEMA, GECE_KARSILIGI, GECIS_HEDIYE_TEMASI, KART_PARASI, KOSTUMLER, SAYFADA_BOLUM, TEMALAR, VARSAYILAN_TEMA, type Kostum, type Tema } from './ayarlar';
import { etkinlikTemasiMi } from './ayTemasi';
import { rozetGecisi } from './rozet';

const ANAHTAR = 'dk-lite-koleksiyon';
// Güncellemeden önce kaydı olan oyuncuyu gösteren öbür anahtarlar (koleksiyon kaydı hiç yazılmamış olabilir).
const ESKI_OYUNCU_ANAHTARLARI = ['dk-lite-kayit', 'dk-lite-ogretici'];
// Kaydın sürümü. 2: 2.0.0 renk geçişi yapıldı (Krem, Mor, Koyu mor). Alanı olmayan kayıt 1.0.x kaydıdır.
export const KAYIT_SURUMU = 2;

export interface KoleksiyonKaydi {
  surum: number; // KAYIT_SURUMU; geçiş bir kez yapılır
  para: number;
  temalar: Tema[]; // sahip olunan temalar (yeni renkler, eski temalar, etkinlik temaları)
  tema: Tema; // seçili tema
  kostumler: Kostum[]; // alınan kostümler
  kostum: Kostum; // dondurmacının giydiği
  rozetler: string[]; // alınan rozetler
  musteri: number; // toplam hizmet edilen müşteri
  enUzunSeri: number;
  gunlukSeri: number; // art arda alınan günlük ödül (en çok)
  eskiYildizParasi: boolean; // para gelmeden önce toplanan yıldızların parası verildi mi
  // Ödülü verilmiş otuzluklar (0: 1–30, 1: 31–60 …). 30 Aralık 2026'ya kadar "açılan lokasyon kartları"ydı; alanın adı
  // eski kayıtlar okunabilsin diye aynı kaldı: kartını almış oyuncuya aynı otuzluk için ikinci kez para verilmez.
  kartlar: number[];
  // 2.0.0 rozet sayaçları (src/rozet.ts); eski oyuncuda sıfırdan başlar.
  gunSerisi: number; // art arda gün: süren seri (günlük ödülün alındığı günler)
  gunSerisiEnCok: number; // en uzun seri
  gunSerisiGunu: string; // son sayılan gün "YYYY-AA-GG" (yoksa boş)
  temizBolum: number; // boşa top göndermeden bitirilen bölüm
}

let bellek: KoleksiyonKaydi | null = null;

const temaGecerli = (t: unknown): t is Tema => typeof t === 'string' && (TEMALAR.includes(t) || ESKI_TEMALAR.includes(t) || etkinlikTemasiMi(t));
const sayiMi = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

// Saklanan ham kaydı denetler ve 2.0.0 renk geçişini yapar (Kemal, 30 Aralık 2026). Saf işlev: hiçbir yere yazmaz.
// - Yeni oyuncu (kayıt yok): Krem açık ve seçili; eski temaları görmez.
// - Güncellemeden önce kaydı olan (`surum` alanı yok, ya da kayıt yok ama `eskiOyuncu`): temaları silinmez, seçili
//   teması değişmez (yoksa ya da bozuksa eski başlangıç teması); Krem açılır, yeni Mor hediye, Gece'si olana Koyu mor.
// - Geçişi yapılmış kayıt (`surum` 2): olduğu gibi okunur; ikinci kez hediye verilmez, sonuç aynıdır.
// Bozuk ya da eksik alan varsayılanla dolar; kayıt bozuksa oyun yine açılır.
export function koleksiyonCoz(ham: unknown, eskiOyuncu = false): KoleksiyonKaydi {
  const k: KoleksiyonKaydi = { surum: KAYIT_SURUMU, para: 0, temalar: [VARSAYILAN_TEMA], tema: VARSAYILAN_TEMA, kostumler: [KOSTUMLER[0]], kostum: KOSTUMLER[0], rozetler: [], musteri: 0, enUzunSeri: 0, gunlukSeri: 0, eskiYildizParasi: false, kartlar: [], gunSerisi: 0, gunSerisiEnCok: 0, gunSerisiGunu: '', temizBolum: 0 };
  const h = (ham && typeof ham === 'object' && !Array.isArray(ham) ? ham : null) as Partial<Record<keyof KoleksiyonKaydi, unknown>> | null;
  if (!h && !eskiOyuncu) return k;
  const gecmis = !!h && sayiMi(h.surum) && h.surum >= KAYIT_SURUMU;
  const temalar: Tema[] = [];
  const ekle = (t: Tema) => { if (!temalar.includes(t)) temalar.push(t); };
  if (h && Array.isArray(h.temalar)) for (const t of h.temalar) if (temaGecerli(t)) ekle(t);
  if (!gecmis) {
    // 1.0.x kaydı: eski başlangıç teması her oyuncuda vardı.
    if (!temalar.includes(ESKI_VARSAYILAN_TEMA)) temalar.unshift(ESKI_VARSAYILAN_TEMA);
    ekle(VARSAYILAN_TEMA);
    ekle(GECIS_HEDIYE_TEMASI);
    if (temalar.includes(GECE_KARSILIGI.eski)) ekle(GECE_KARSILIGI.yeni);
  } else if (!temalar.includes(VARSAYILAN_TEMA)) temalar.unshift(VARSAYILAN_TEMA);
  k.temalar = temalar;
  const secili = h ? h.tema : undefined;
  k.tema = typeof secili === 'string' && temalar.includes(secili) ? secili : gecmis ? VARSAYILAN_TEMA : ESKI_VARSAYILAN_TEMA;
  if (!h) return k;
  if (sayiMi(h.para)) k.para = Math.max(0, Math.floor(h.para));
  if (Array.isArray(h.kostumler)) {
    const ks = h.kostumler.filter((x): x is Kostum => typeof x === 'string' && KOSTUMLER.includes(x));
    k.kostumler = [...new Set([KOSTUMLER[0], ...ks])];
  }
  if (typeof h.kostum === 'string' && k.kostumler.includes(h.kostum)) k.kostum = h.kostum;
  // Rozetler: eski 12 rozetten karşılığı olanlar yeni takımda açık gelir (ödülsüz; src/rozet.ts). Hiçbiri silinmez.
  if (Array.isArray(h.rozetler)) k.rozetler = rozetGecisi([...new Set(h.rozetler.filter((r): r is string => typeof r === 'string'))]);
  if (sayiMi(h.musteri)) k.musteri = Math.max(0, Math.floor(h.musteri));
  if (sayiMi(h.enUzunSeri)) k.enUzunSeri = Math.max(0, Math.floor(h.enUzunSeri));
  if (Array.isArray(h.kartlar)) k.kartlar = h.kartlar.filter((x): x is number => Number.isInteger(x));
  if (h.eskiYildizParasi === true) k.eskiYildizParasi = true;
  if (sayiMi(h.gunlukSeri)) k.gunlukSeri = Math.max(0, Math.floor(h.gunlukSeri));
  if (sayiMi(h.gunSerisi)) k.gunSerisi = Math.max(0, Math.floor(h.gunSerisi));
  if (sayiMi(h.gunSerisiEnCok)) k.gunSerisiEnCok = Math.max(0, Math.floor(h.gunSerisiEnCok));
  k.gunSerisiEnCok = Math.max(k.gunSerisiEnCok, k.gunSerisi);
  if (typeof h.gunSerisiGunu === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(h.gunSerisiGunu)) k.gunSerisiGunu = h.gunSerisiGunu;
  if (sayiMi(h.temizBolum)) k.temizBolum = Math.max(0, Math.floor(h.temizBolum));
  return k;
}

export function koleksiyon(): KoleksiyonKaydi {
  if (bellek) return bellek;
  let ham: unknown = null;
  let metin: string | null = null;
  let eskiOyuncu = false;
  try {
    metin = window.localStorage.getItem(ANAHTAR);
    eskiOyuncu = metin !== null || ESKI_OYUNCU_ANAHTARLARI.some((a) => window.localStorage.getItem(a) !== null);
    if (metin) ham = JSON.parse(metin);
  } catch {
    // Okunamadı; kayıt bozuksa aşağıda varsayılanlarla kurulur.
  }
  bellek = koleksiyonCoz(ham, eskiOyuncu);
  // Geçiş ya da ilk kuruluş hemen saklanır: `surum` yazılmazsa yeni oyuncu bir sonraki açılışta eski oyuncu sayılırdı.
  const h = ham as { surum?: unknown } | null;
  if (!(h && typeof h === 'object' && h.surum === KAYIT_SURUMU)) kaydet();
  return bellek;
}

export function kaydet(): void {
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(koleksiyon()));
  } catch {
    // Saklanamadı; bellekte kalır.
  }
}

export function paraEkle(n: number): void {
  koleksiyon().para += Math.max(0, Math.round(n));
  kaydet();
}

export function paraHarca(n: number): boolean {
  const k = koleksiyon();
  if (k.para < n) return false;
  k.para -= n;
  kaydet();
  return true;
}

// Otuzluk ödülü (Kemal, 30 Aralık 2026; tasarım belgesi 1.28): lokasyon kartları kalktı, her 30 bölümlük dilim
// bitince gelen para (ayar dosyası `para.kart`) sürer. Bitmiş ama ödülü verilmemiş her otuzluğun parasını verir,
// verilen toplamı döndürür. Verilenler kayıttaki `kartlar` listesinde durur; eski sürümde kartını almış oyuncunun
// listesi aynen okunur, aynı otuzluk için ikinci kez verilmez.
export function otuzlukOdulVer(yildizlar: number[]): number {
  const k = koleksiyon();
  let verilen = 0;
  for (let m = 0; (m + 1) * SAYFADA_BOLUM <= BOLUM_SAYISI; m++) {
    if (k.kartlar.includes(m)) continue;
    let bitti = true;
    for (let no = m * SAYFADA_BOLUM + 1; no <= (m + 1) * SAYFADA_BOLUM; no++) if ((yildizlar[no - 1] ?? 0) === 0) bitti = false;
    if (!bitti) continue;
    k.kartlar.push(m);
    k.para += KART_PARASI;
    verilen += KART_PARASI;
  }
  if (verilen > 0) kaydet();
  return verilen;
}
