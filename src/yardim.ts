// Yardımcılar, galibiyet serisi ve günlük ödül kaydı (tasarım belgesi 0.34).
// Telefonda saklanır (bölüm kaydından ayrı). Saklama çalışmazsa bu açılış boyunca
// bellekte durur.

import { saatGeriAlindiysa } from './saat';
import { BASLANGIC_YARDIMCI, HIZ_SURE_SN, GUNLUK_ODULLER, ODUL_YARDIMCILARI, YARDIMCI_IDLERI, type Yardimci } from './ayarlar';

const ANAHTAR = 'dk-lite-yardim';

interface YardimKaydi {
  adet: Record<Yardimci, number>; // kayıtta olmayan yardımcı 1 sayılır: 2× hız böylece eski oyuncuya da 1 hediye gelir
  hizKalan: number; // başlamış 2× hızın kalan süresi (sn); 0: başlamış yok
  seri: number; // art arda kazanılan bölüm
  gunlukSira: number; // en son alınan günlük ödülün sırası (0–6); -1: hiç alınmadı
  gunlukTarih: string; // en son alındığı gün (YYYY-AA-GG, telefonun saatine göre)
  gunlukIleri?: string; // telefonun tarihi çok geri alındıysa: ondan önce alınmış son gün (yalnız o zaman yazılır)
  gunlukAcilan: string[]; // ödül penceresinin kendiliğinden açıldığı son günler (1.0.4 ve öncesinin kaydında bu alan yok)
}

let bellek: YardimKaydi | null = null;

function oku(): YardimKaydi {
  if (bellek) return bellek;
  const adet = Object.fromEntries(ODUL_YARDIMCILARI.map((y) => [y, BASLANGIC_YARDIMCI])) as Record<Yardimci, number>;
  const k: YardimKaydi = { adet, hizKalan: 0, seri: 0, gunlukSira: -1, gunlukTarih: '', gunlukAcilan: [] };
  try {
    const h = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as Partial<YardimKaydi> | null;
    if (h && h.adet) for (const y of ODUL_YARDIMCILARI) if (Number.isFinite(h.adet[y])) adet[y] = Math.max(0, Math.floor(h.adet[y]));
    if (h && Number.isFinite(h.hizKalan)) k.hizKalan = Math.min(HIZ_SURE_SN, Math.max(0, h.hizKalan!));
    if (h && Number.isFinite(h.seri)) k.seri = Math.max(0, Math.floor(h.seri!));
    if (h && Number.isFinite(h.gunlukSira)) k.gunlukSira = Math.floor(h.gunlukSira!);
    if (h && typeof h.gunlukTarih === 'string') k.gunlukTarih = h.gunlukTarih;
    if (h && typeof h.gunlukIleri === 'string') k.gunlukIleri = h.gunlukIleri;
    if (h && Array.isArray(h.gunlukAcilan)) k.gunlukAcilan = h.gunlukAcilan.filter((g) => typeof g === 'string');
  } catch {
    // Okunamadı; baştan başlar.
  }
  bellek = k;
  return k;
}

function yaz(): void {
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(oku()));
  } catch {
    // Saklanamadı; bellekte kalır.
  }
}

export function yardimciAdet(y: Yardimci): number {
  return oku().adet[y];
}

export function yardimciEkle(y: Yardimci, n = 1): void {
  oku().adet[y] += n;
  yaz();
}

// Bir yardımcıyı harcar; yoksa false.
export function yardimciHarca(y: Yardimci): boolean {
  const k = oku();
  if (k.adet[y] <= 0) return false;
  k.adet[y]--;
  yaz();
  return true;
}

export function hizKalanOku(): number {
  return oku().hizKalan;
}

export function hizKalanYaz(sn: number): void {
  oku().hizKalan = Math.max(0, sn);
  yaz();
}

// `hizli`: 2× hız da çıkabilir (Günlük Ödül, sandık, gümüş rozet); galibiyet serisinin ödülünde yok.
export function rastgeleYardimci(hizli = false): Yardimci {
  const havuz: readonly Yardimci[] = hizli ? ODUL_YARDIMCILARI : YARDIMCI_IDLERI;
  return havuz[Math.min(havuz.length - 1, Math.floor(Math.random() * havuz.length))];
}

export function seriOku(): number {
  return oku().seri;
}

// Kazanınca seri bir artar, kaybedince sıfırlanır; yeni seriyi verir.
export function seriGuncelle(kazandi: boolean): number {
  const k = oku();
  k.seri = kazandi ? k.seri + 1 : 0;
  yaz();
  return k.seri;
}

function gunYazisi(d: Date): string {
  const a = String(d.getMonth() + 1).padStart(2, '0');
  const g = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${a}-${g}`;
}

// Telefonun tarihi geri alınınca alınmış ödül yeniden açılmaz (Kemal, 30 Aralık 2026; tasarım belgesi 2.00 eki).
// - Son alınan gün en çok bir hafta ilerideyse hiçbir şey değişmez: o gün geçilene kadar ödül yok.
// - Daha ilerideyse saat yanlışlıkla ileri alınıp düzeltilmiş olabilir; oyuncu kilitli kalmasın diye can sayacındaki kural
//   (src/saat.ts): bekleme bugünden başlar, ertesi gün ödül var; o ileri gün gelince yine alınmış sayılır.
const GERI_BEKLEME_GUN = 7; // teknik değer
const gunNo = (tarih: string) => Date.parse(`${tarih}T00:00:00Z`) / 864e5; // bozuk ya da boş tarihte NaN
const gunYaz = (no: number) => new Date(no * 864e5).toISOString().slice(0, 10);

// Kaydı bugüne göre düzeltir; bugün için ödül alınmış sayılıyorsa true.
function gunlukAlinmisMi(k: YardimKaydi, simdi: Date): boolean {
  const bugun = gunNo(gunYazisi(simdi));
  const son = gunNo(k.gunlukTarih);
  if (!Number.isFinite(son)) return false;
  if (son > bugun && son - bugun <= GERI_BEKLEME_GUN) return true;
  const ileri = k.gunlukIleri === undefined ? NaN : gunNo(k.gunlukIleri);
  const y = saatGeriAlindiysa(son, Number.isFinite(ileri) ? ileri : undefined, bugun);
  const yeniIleri = y.ileri === undefined ? undefined : gunYaz(y.ileri);
  if (y.an !== son || yeniIleri !== k.gunlukIleri) {
    k.gunlukTarih = gunYaz(y.an);
    k.gunlukIleri = yeniIleri;
    yaz();
  }
  return y.an >= bugun;
}

// Bugünün günlük ödülü: alınacak sıra (0–6) ya da bugün alındıysa null.
export function gunlukBugun(simdi = new Date()): number | null {
  const k = oku();
  if (gunlukAlinmisMi(k, simdi)) return null;
  const dun = new Date(simdi);
  dun.setDate(dun.getDate() - 1);
  // Dün alındıysa sıradaki gün; bir gün atlandıysa (ya da hiç alınmadıysa) 1. gün.
  if (k.gunlukTarih === gunYazisi(dun)) return (k.gunlukSira + 1) % GUNLUK_ODULLER.length;
  return 0;
}

// Bugün alınan (ya da tarih geri alındığı için alınmış sayılan) ödülün sırası (0–6); alınmadıysa null (2.0.0: Günlük sayfasındaki şerit).
export function gunlukSonSira(simdi = new Date()): number | null {
  const k = oku();
  return gunlukAlinmisMi(k, simdi) && k.gunlukSira >= 0 ? k.gunlukSira : null;
}

export function gunlukAlindi(sira: number, simdi = new Date()): void {
  const k = oku();
  k.gunlukSira = sira;
  k.gunlukTarih = gunYazisi(simdi);
  yaz();
}

// Günlük Ödül penceresi günde bir kez kendiliğinden açılır (Kemal, 29 Aralık 2026; tasarım belgesi 1.27). Yalnız
// pencerenin açılmasını tutar; ödülün alınıp alınmadığı yukarıdadır. Tek gün değil son günler saklanır: telefonun tarihi
// değiştirilip yerine getirilince aynı gün yeniden açılmaz, yanlış tarih düzeltilince de pencere takılı kalmaz.
const SAKLANAN_GUN = 10; // teknik değer

export function gunlukAcildiMi(simdi = new Date()): boolean {
  return oku().gunlukAcilan.includes(gunYazisi(simdi));
}

export function gunlukAcildi(simdi = new Date()): void {
  const k = oku();
  k.gunlukAcilan = [...k.gunlukAcilan, gunYazisi(simdi)].slice(-SAKLANAN_GUN);
  yaz();
}
