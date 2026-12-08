// Ses ve titreşim (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65).
// Tek modül: müzik ve efekt iki ayrı kanal, ortak ses seviyesi. Kapalıyken hiçbir şey çalmaz.
// Oyun 1.0'da sessiz (0.64): aşağıdaki dosya listeleri boş, yani bugün hiçbir ses çalmaz.
// Gerçek sesler sonra gelir: kaynağı Kemal'e sorulur, docs/lisanslar.md'ye yazılır, yolu buraya
// (public/ altına göre, ör. 'sesler/dokunma.mp3') eklenir. Listede birden çok dosya varsa sırayla değişir.
// Titreşim navigator.vibrate varsa çalışır (iPhone Safari web'de desteklemez).
import type { Ayarlar } from './kayit';

export type SesOlayi = 'dokunma' | 'eslesme' | 'kazanma';

// DENEME: dosya yolları boş (ses yok). Kemal sesleri seçince dolar.
export const EFEKT_DOSYALARI: Record<SesOlayi, string[]> = {
  dokunma: [], // sütuna dokunup top banda gidince
  eslesme: [], // müşterinin isteği tamamlanınca (başının üstünde kalp)
  kazanma: [], // bölüm kazanılınca (sonuç penceresi)
};
// DENEME: müzik dosyası yok.
export const MUZIK_DOSYALARI: string[] = [];

// Titreşim süreleri (milisaniye; titreşim, ara, titreşim ...).
// Eşleşme = müşterinin siparişi tamamen dolunca (kalp çıkınca); kısmi teslimde çalmaz.
// Onaylı (Kemal, 8 Aralık 2026: sipariş dolunca kısa, tatmin edici, abartısız): 18 ms dokunuş,
// 30 ms ara, 28 ms biraz daha dolgun ikinci dokunuş; toplam 76 ms. İkinci vuruşun biraz uzun olması
// "tamam" hissi verir; 20 ms'nin altı bazı telefonlarda hissedilmez, 100 ms'yi geçmek abartılı olur.
// Animasyonları azalt açıkken de çalışır (yalnız Ayarlar → Titreşim'e bağlı).
const TITRESIM: Record<SesOlayi, number | number[]> = {
  dokunma: 15, // DENEME: 30 Ekim'den beri; Kemal'e soruldu (kalsın mı?)
  eslesme: [18, 30, 28],
  kazanma: [40, 60, 40, 60, 80], // DENEME: Kemal'e soruldu (kalsın mı?)
};

let ayar: Ayarlar | null = null;
const sira: Record<SesOlayi, number> = { dokunma: 0, eslesme: 0, kazanma: 0 };
let muzik: HTMLAudioElement | null = null;

// Oyun açılınca ayarlar buraya bağlanır; ayar değişince aynı nesne güncellendiği için yeniden bağlamak gerekmez.
export function sesAyarlariniBagla(a: Ayarlar): void {
  ayar = a;
}

const seviye = () => Math.max(0, Math.min(1, (ayar?.sesSeviyesi ?? 100) / 100));

// Efekt sesi: efekt kapalıysa, seviye 0'sa ya da dosya yoksa sessiz kalır.
export function efektCal(olay: SesOlayi): void {
  if (!ayar || !ayar.efekt || seviye() === 0) return;
  const liste = EFEKT_DOSYALARI[olay];
  if (!liste.length || typeof Audio === 'undefined') return;
  const yol = liste[sira[olay]++ % liste.length];
  try {
    const s = new Audio(yol);
    s.volume = seviye();
    void s.play().catch(() => {});
  } catch {
    // Çalınamadı; oyun sessiz sürer.
  }
}

// Titreşim: ayarda kapalıysa ya da telefon desteklemiyorsa hiçbir şey olmaz.
export function titret(olay: SesOlayi): void {
  if (!ayar || !ayar.titresim || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(TITRESIM[olay]);
  } catch {
    // Titreşim yoksa sessizce geçilir.
  }
}

// Olay: ses ve titreşim birlikte.
export function geriBildirim(olay: SesOlayi): void {
  efektCal(olay);
  titret(olay);
}

// Müzik: açıksa ve dosya varsa döngüde çalar; kapalıysa durur. Seviye değişince ses de değişir.
// Tarayıcı ilk dokunuştan önce sesi açmaz; main.ts ilk dokunuşta bunu bir kez çağırır.
export function muzikGuncelle(): void {
  const acik = !!ayar && ayar.muzik && seviye() > 0 && MUZIK_DOSYALARI.length > 0 && typeof Audio !== 'undefined';
  if (!acik) {
    muzik?.pause();
    return;
  }
  try {
    if (!muzik) {
      muzik = new Audio(MUZIK_DOSYALARI[0]);
      muzik.loop = true;
    }
    muzik.volume = seviye();
    void muzik.play().catch(() => {});
  } catch {
    // Çalınamadı; oyun sessiz sürer.
  }
}
