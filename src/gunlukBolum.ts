// Günlük bölüm (tasarım belgesi 0.55; Kemal, 1 Aralık 2026). Kurallar ekrandan ayrı; ekran oyun.ts'te
// (giriş ekranındaki düğme ve takvim penceresi). Düzen kart oyunundaki src/oyun/gunluk.ts'ten alındı.
//
// - Her gün bir bölüm. Bulmaca herkese aynı: tarihten çıkan sabit tohumla kurulur (src/bolum.ts →
//   gunlukBolumKur); çeşitler oyuncunun açtığı ürünlerle eşlenir.
// - Bugün ve geçmiş günler oynanır; gelecek günler kilitli. Kazanılan güne yıldız konur.
// - Ayın bütün günleri yıldızlanınca o ayın pulu; çeyreğin üç pulu tamamlanınca büyük pul (src/pul/seri.ts).
//   Geçmiş ay sonradan tamamlanabilir. Ayrı pul kaydı yok: kazanılan aylar yıldızlardan hesaplanır.
// - Takvim en çok Ekim 2026'ya kadar geri gider. Pul koleksiyonu ise Ocak 2027'den başlar (Kemal, 7 Aralık
//   2026; src/pul/pullar.ts → PUL_BASLANGIC): ondan önceki aylar tamamlansa da pul vermez.
import { PUL_BASLANGIC } from './pul/pullar';
import { simdi as telefonTarihi } from './tarih';

// ---------- Tarih: telefonun kendi saatine göre (yerel gece yarısı; denemede taklit edilebilir, src/tarih.ts) ----------

const iki = (n: number) => String(n).padStart(2, '0');

export const tarihYaz = (yil: number, ay: number, gun: number) => `${yil}-${iki(ay)}-${iki(gun)}`;

export function bugunTarih(simdi: Date = telefonTarihi()): string {
  return tarihYaz(simdi.getFullYear(), simdi.getMonth() + 1, simdi.getDate());
}

export function tarihOku(tarih: string): { yil: number; ay: number; gun: number } {
  const [yil, ay, gun] = tarih.split('-').map(Number);
  return { yil, ay, gun };
}

export const ayinGunSayisi = (yil: number, ay: number) => new Date(yil, ay, 0).getDate();

// Ayın ilk günü haftanın kaçıncı günü (Pazartesi 0, Pazar 6)
const ayinIlkGunu = (yil: number, ay: number) => (new Date(yil, ay - 1, 1).getDay() + 6) % 7;

// Takvim hücreleri: Pazartesi'den başlayan haftalar; ay başından önceki ve sonundaki boş yerler null
export function takvimHucreleri(yil: number, ay: number): (number | null)[] {
  const hucreler: (number | null)[] = Array.from({ length: ayinIlkGunu(yil, ay) }, () => null);
  for (let g = 1; g <= ayinGunSayisi(yil, ay); g++) hucreler.push(g);
  while (hucreler.length % 7) hucreler.push(null);
  return hucreler;
}

export const oncekiAy = (yil: number, ay: number) => (ay === 1 ? { yil: yil - 1, ay: 12 } : { yil, ay: ay - 1 });
export const sonrakiAy = (yil: number, ay: number) => (ay === 12 ? { yil: yil + 1, ay: 1 } : { yil, ay: ay + 1 });

// Takvimin ilk ayı (Ekim 2026; Kemal). O ayda geri ok kapalı. 7 Aralık 2026'ya kadar pul koleksiyonunun
// da ilk ayıydı; pullar 2027'ye ötelenince takvim yerinde kaldı.
const TAKVIM_BASLANGIC = '2026-10';
export const TAKVIM_ILK_AY = { yil: Number(TAKVIM_BASLANGIC.slice(0, 4)), ay: Number(TAKVIM_BASLANGIC.slice(5, 7)) };
export const oncekiAyaGidilirMi = (yil: number, ay: number) =>
  yil > TAKVIM_ILK_AY.yil || (yil === TAKVIM_ILK_AY.yil && ay > TAKVIM_ILK_AY.ay);

export type GunDurumu = 'gecmis' | 'bugun' | 'gelecek';

// Tarihler "YYYY-AA-GG" biçiminde olduğu için yazı olarak karşılaştırılır
export function gunDurumu(tarih: string, bugun: string): GunDurumu {
  if (tarih === bugun) return 'bugun';
  return tarih < bugun ? 'gecmis' : 'gelecek';
}

// Oynanabilir gün: takvimin ilk ayından bugüne kadar (gelecek günler kilitli)
export const oynanabilirMi = (tarih: string, bugun: string) =>
  gunDurumu(tarih, bugun) !== 'gelecek' && tarih.slice(0, 7) >= TAKVIM_BASLANGIC;

// ---------- Tohum: aynı gün her telefonda aynı sayı ----------

// Yazıdan 32 bitlik sayı (FNV-1a). Değiştirilirse bütün günlerin bulmacası değişir.
export function gunlukTohum(tarih: string): number {
  const yazi = `${tarih}|dk-lite|gunluk`;
  let h = 0x811c9dc5;
  for (let i = 0; i < yazi.length; i++) {
    h ^= yazi.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// ---------- Yıldızlar: telefonda saklanır ----------

const ANAHTAR = 'dk-lite-gunluk-bolum';
const TARIH_BICIMI = /^\d{4}-\d{2}-\d{2}$/;

// Kazanılan günler ("YYYY-AA-GG", sıralı)
export function gunlukYildizlar(): string[] {
  try {
    const h = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(h)) return [...new Set(h.filter((t): t is string => typeof t === 'string' && TARIH_BICIMI.test(t)))].sort();
  } catch {
    // Okunamadı; takvim boş görünür.
  }
  return [];
}

export const aydakiYildizlar = (yildizlar: string[], yil: number, ay: number) =>
  yildizlar.filter((t) => t.startsWith(`${yil}-${iki(ay)}-`)).length;

export const ayTamamMi = (yildizlar: string[], yil: number, ay: number) =>
  aydakiYildizlar(yildizlar, yil, ay) === ayinGunSayisi(yil, ay);

// Bütün günleri yıldızlanan aylar ("YYYY-AA", eskiden yeniye), pul koleksiyonunun ilk ayından: her biri bir pul (src/pul girdisi)
export function tamamlananAylar(yildizlar: string[]): string[] {
  const aylar = [...new Set(yildizlar.map((t) => t.slice(0, 7)))].sort();
  return aylar.filter((a) => a >= PUL_BASLANGIC && ayTamamMi(yildizlar, Number(a.slice(0, 4)), Number(a.slice(5, 7))));
}

export interface YildizSonucu {
  yeniYildiz: boolean; // bu kazançla o güne ilk kez yıldız geldi
  ayTamam: boolean; // bu yıldızla ay tamamlandı ve ayın pulu geldi (yalnız PUL_BASLANGIC'tan sonra)
}

// Günün bölümü kazanıldı: o güne yıldız konur. Gelecek bir güne yıldız konmaz.
export function gunlukYildizEkle(tarih: string, bugun: string = bugunTarih()): YildizSonucu {
  const liste = gunlukYildizlar();
  if (!TARIH_BICIMI.test(tarih) || !oynanabilirMi(tarih, bugun) || liste.includes(tarih)) return { yeniYildiz: false, ayTamam: false };
  liste.push(tarih);
  liste.sort();
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  } catch {
    // Saklanamadı (telefon saklamaya izin vermiyor); yıldız kalıcı olmaz, oyun sürer.
  }
  const { yil, ay } = tarihOku(tarih);
  return { yeniYildiz: true, ayTamam: tarih.slice(0, 7) >= PUL_BASLANGIC && ayTamamMi(liste, yil, ay) };
}
