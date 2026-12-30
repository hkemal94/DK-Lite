// Etkinlik bölümleri: kayıt (tasarım belgesi 0.63; Kemal, 5 Aralık 2026). Ekran oyun.ts'te.
//
// - Etkinlik yalnız kendi günlerinde açık (özel günün çevresinde birkaç gün; src/ayTemasi.ts → etkinlikBul).
//   Süre bitince kapanır; kaçırılan etkinliğin cezası yok, bir sonraki etkinlik baştan.
// - Ayrı kısa bölüm dizisi (ETKINLIK_BOLUM_SAYISI, onaylı, Kemal 7 Aralık 2026), etkinliğin ürünüyle. Bölümler sırayla açılır.
// - Ödül: her bölüm ilk kez kazanılınca para; son bölüm ilk kez kazanılınca sandık (can, yardımcı, para)
//   ve etkinliğin teması (mağazanın Temalar sekmesinde "seçilebilir" olarak durur). Etkinlik pul vermez.
// Kayıt telefonda: her etkinlik için kazanılan bölüm sayısı.
import { ETKINLIK_BOLUM_SAYISI } from './ayTemasi';

const ANAHTAR = 'dk-lite-etkinlik';

type Kayit = Record<string, number>; // etkinlik id → kazanılan bölüm sayısı (sırayla)

function oku(): Kayit {
  try {
    const h = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (h && typeof h === 'object' && !Array.isArray(h)) {
      const k: Kayit = {};
      for (const [id, n] of Object.entries(h as Record<string, unknown>)) {
        if (typeof n === 'number' && Number.isFinite(n)) k[id] = Math.max(0, Math.min(ETKINLIK_BOLUM_SAYISI, Math.floor(n)));
      }
      return k;
    }
  } catch {
    // Okunamadı; etkinlik baştan.
  }
  return {};
}

// Kaç bölüm kazanıldı (0 … ETKINLIK_BOLUM_SAYISI).
export function etkinlikKazanilan(id: string): number {
  return oku()[id] ?? 0;
}

// Tamamlanan etkinlik sayısı (bütün bölümleri kazanılan): toplam, yıllar birikir; aynı bayramın iki yılı iki kez,
// Ramazan ve Kurban ayrı sayılır. Takvimden kalkan etkinliklerden tamamlanmış olanlar da sayılır (rozet: src/rozet.ts).
export function tamamlananEtkinlikSayisi(): number {
  return Object.values(oku()).filter((n) => n >= ETKINLIK_BOLUM_SAYISI).length;
}

export const etkinlikBittiMi = (id: string) => etkinlikKazanilan(id) >= ETKINLIK_BOLUM_SAYISI;

export interface EtkinlikSonucu {
  ilkKez: boolean; // bu bölüm ilk kez kazanıldı
  sonBolum: boolean; // bu kazançla dizi bitti (son bölüm ilk kez)
}

// `sira` (1'den) kazanıldı. Yalnız sıradaki bölüm ilerletir; tekrar oynanan bölüm bir şey değiştirmez.
export function etkinlikKazanildi(id: string, sira: number): EtkinlikSonucu {
  const k = oku();
  const once = k[id] ?? 0;
  if (sira !== once + 1 || sira > ETKINLIK_BOLUM_SAYISI) return { ilkKez: false, sonBolum: false };
  k[id] = sira;
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(k));
  } catch {
    // Saklanamadı; ilerleme kalıcı olmaz, oyun sürer.
  }
  return { ilkKez: true, sonBolum: sira === ETKINLIK_BOLUM_SAYISI };
}
