// Rozetler (2.0.0; Kemal, 30 Aralık 2026; tasarım belgesi 2.00): 8 konu, her konuda bronz, gümüş, altın: 24 rozet.
// Bu dosya saf hesaptır (ekran yok, kayda yazmaz): hedefler, ödüller, eski rozetlerin karşılığı, art arda gün sayacı.
// Çizimler public/gorseller/rozetler/rozet-<konu>-<kademe>.webp; kazanılmamış hâli aynı resim, gri ve soluk (stil.css).
import { t } from './dil';

export const ROZET_KONULARI = ['bolum', 'musteri', 'yildiz', 'ustuste', 'urun', 'gun', 'temiz', 'etkinlik'] as const;
export type RozetKonusu = (typeof ROZET_KONULARI)[number];
export const ROZET_KADEMELERI = ['bronz', 'gumus', 'altin'] as const;
export type RozetKademesi = (typeof ROZET_KADEMELERI)[number];
export type RozetOdulu = { para: number; yardimci?: boolean; can?: boolean };

// Hedefler (onaylı). Ürünün altını "hepsi": sayı koddan gelir (yeni ürün eklenince kendiliğinden büyür).
// Bölümün altını 1200: oyundaki bölüm sayısından bağımsız, sabit.
const HEDEFLER: Record<RozetKonusu, [number, number, number | 'hepsi']> = {
  bolum: [30, 300, 1200], // geçilen bölüm
  musteri: [100, 1000, 10000], // hizmet edilen müşteri
  yildiz: [10, 50, 300], // üç yıldızlı bölüm
  ustuste: [5, 10, 25], // üst üste kazanma (en uzun seri)
  urun: [10, 25, 'hepsi'], // açılan ürün
  gun: [7, 30, 100], // art arda gün (günlük ödül alınan günler)
  temiz: [1, 10, 50], // boşa top göndermeden bitirilen bölüm
  etkinlik: [1, 3, 7], // tamamlanan etkinlik (toplam; yıllar birikir, Ramazan ve Kurban ayrı sayılır)
};
// Ödüller (onaylı): bronz 100 altın · gümüş 200 altın + 1 yardımcı · altın 300 altın + 1 can.
const ODULLER: Record<RozetKademesi, RozetOdulu> = { bronz: { para: 100 }, gumus: { para: 200, yardimci: true }, altin: { para: 300, can: true } };

export const rozetKimligi = (konu: RozetKonusu, kademe: RozetKademesi) => `${konu}-${kademe}`;
// 24 rozet, Albüm'deki sırayla: her satır bir konu, soldan sağa bronz, gümüş, altın.
export const YENI_ROZETLER: { id: string; konu: RozetKonusu; kademe: RozetKademesi }[] = ROZET_KONULARI.flatMap((konu) =>
  ROZET_KADEMELERI.map((kademe) => ({ id: rozetKimligi(konu, kademe), konu, kademe })),
);
const BUL = new Map(YENI_ROZETLER.map((r) => [r.id, r]));
export const yeniRozetMi = (id: string) => BUL.has(id);

// Sayaçlar: her konunun bugünkü sayısı. `urunToplam` oyundaki bütün ürünlerin sayısı.
export type RozetSayaclari = Record<RozetKonusu, number> & { urunToplam: number };

export function rozetHedefi(id: string, urunToplam: number): number {
  const r = BUL.get(id);
  if (!r) return Infinity;
  const h = HEDEFLER[r.konu][ROZET_KADEMELERI.indexOf(r.kademe)];
  return h === 'hepsi' ? Math.max(1, urunToplam) : h;
}

export function rozetOdulu(id: string): RozetOdulu {
  const r = BUL.get(id);
  return r ? ODULLER[r.kademe] : { para: 0 };
}

export function rozetResmi(id: string): string {
  return `gorseller/rozetler/rozet-${id}.webp`;
}

// Rozetin adı: konu ve hedef cümlesi (süslü ad yok; adlar aday, Kemal görür).
export function rozetAdi(id: string, urunToplam: number): string {
  const r = BUL.get(id);
  if (!r) return '';
  const n = rozetHedefi(id, urunToplam);
  switch (r.konu) {
    case 'bolum':
      return t('{0} bölüm geç', n);
    case 'musteri':
      return t('{0} müşteriye hizmet et', n);
    case 'yildiz':
      return t('{0} bölümü üç yıldızla bitir', n);
    case 'ustuste':
      return t('Üst üste {0} bölüm kazan', n);
    case 'urun':
      return r.kademe === 'altin' ? t('Bütün ürünleri aç') : t('{0} ürün aç', n);
    case 'gun':
      return t('{0} gün art arda günlük ödül al', n);
    case 'temiz':
      return t('Boşa top göndermeden {0} bölüm bitir', n);
    case 'etkinlik':
      return t('{0} etkinlik tamamla', n);
  }
}

export function rozetTamam(id: string, s: RozetSayaclari): boolean {
  const r = BUL.get(id);
  if (!r) return false;
  const n = s[r.konu];
  return Number.isFinite(n) && n >= rozetHedefi(id, s.urunToplam);
}

// Sahip olunmayan ve sayısı dolmuş rozetler (ödülü verilecekler), Albüm sırasıyla.
export function yeniKazanilanlar(sahip: readonly string[], s: RozetSayaclari): string[] {
  return YENI_ROZETLER.filter((r) => !sahip.includes(r.id) && rozetTamam(r.id, s)).map((r) => r.id);
}

// ---------- Eski oyuncu (1.0.x'in 12 rozeti) ----------
// Karşılığı olan 10 eski rozet yeni takımda açık gelir; ödülü 1.0.x'te alındığı için ikinci kez verilmez.
// "Bütün ürünler" rozeti ürünün altınına geçer: sonradan ürün eklense de sahibinde kalır.
export const ESKI_ROZET_KARSILIGI: Record<string, string> = {
  'musteri-100': 'musteri-bronz',
  'musteri-1000': 'musteri-gumus',
  'yildiz3-10': 'yildiz-bronz',
  'yildiz3-50': 'yildiz-gumus',
  'seri-5': 'ustuste-bronz',
  'seri-10': 'ustuste-gumus',
  'urun-10': 'urun-bronz',
  'urun-hepsi': 'urun-altin',
  'gunluk-7': 'gun-bronz',
  kusursuz: 'temiz-bronz',
};
// Karşılığı olmayan iki eski rozet: yalnız kazanmış olanda, Rozetler'in en altında durur.
export const KARSILIKSIZ_ESKI_ROZETLER = ['ilk-adim', 'lokasyon-tam'];

// Kayıttaki rozet listesine eski rozetlerin karşılığını ekler. Hiçbir rozeti silmez; iki kez çalışınca sonuç aynı.
export function rozetGecisi(rozetler: readonly string[]): string[] {
  const yeni = [...rozetler];
  for (const r of rozetler) {
    const k = ESKI_ROZET_KARSILIGI[r];
    if (k && !yeni.includes(k)) yeni.push(k);
  }
  return yeni;
}

// ---------- Art arda gün ----------
// Günlük ödülün alındığı günler sayılır. Dünden sonra bugün alınırsa seri bir artar; arada gün kaçarsa 1'den başlar.
// Aynı gün ikinci kez ya da telefonun tarihi geri alınmışken sayılmaz. Rozet en uzun seriye bakar.
export interface GunSerisi {
  gunSerisi: number; // süren seri
  gunSerisiEnCok: number; // en uzun seri
  gunSerisiGunu: string; // son sayılan gün "YYYY-AA-GG" (yoksa boş)
}
const TARIH = /^\d{4}-\d{2}-\d{2}$/;
function sonrakiGun(tarih: string): string {
  const [y, a, g] = tarih.split('-').map(Number);
  const d = new Date(Date.UTC(y, a - 1, g + 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}
export function gunSerisiIsle(k: GunSerisi, bugun: string): void {
  if (!TARIH.test(bugun)) return;
  const son = TARIH.test(k.gunSerisiGunu) ? k.gunSerisiGunu : '';
  if (son && bugun <= son) return;
  k.gunSerisi = son && sonrakiGun(son) === bugun ? k.gunSerisi + 1 : 1;
  k.gunSerisiEnCok = Math.max(k.gunSerisiEnCok, k.gunSerisi);
  k.gunSerisiGunu = bugun;
}
