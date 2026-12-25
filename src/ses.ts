// Ses ve titreşim (8 Aralık 2026, tasarım belgesi 0.65; sesler 22 Aralık 2026, 0.99).
// Tek modül: müzik ve efekt iki ayrı kanal, ortak ses seviyesi. Kapalıyken hiçbir şey çalmaz.
// Sesleri Kemal seçti (22 Aralık 2026); dosyalar public/sesler/, kaynak ve lisans docs/lisanslar.md.
//
// Efektler Web Audio ile çalar, <audio> ile değil: <audio> iPhone'da ve Android'de telefonun ses odağını
// alır, oyuncunun dinlediği müziği durdurur ya da kısar. Web Audio "ambient" oturumda başka uygulamanın
// sesiyle birlikte çalar. Web Audio yoksa <audio>'ya dönülmez, oyun sessiz kalır.
// Titreşim navigator.vibrate varsa çalışır (iPhone Safari web'de desteklemez; iPhone paketinde TitresimPlugin.swift).
import type { KisiSesi } from './ayarlar';
import type { Ayarlar } from './kayit';
import { baskaMuzikCaliyor } from './baskaMuzik';
import { muzikCal, muzikSustur } from './muzik';
import { IPHONE, iphoneTitret } from './platform';

export type SesOlayi = 'dokunma' | 'eslesme' | 'kazanma';
export type MusteriAni = 'memnun' | 'gitti';

const EFEKT_DOSYALARI: Record<SesOlayi, string> = {
  dokunma: 'sesler/dokunma.mp3', // sütuna dokunup top banda gidince
  eslesme: 'sesler/siparis.mp3', // müşterinin siparişi tamamlanınca (başının üstünde kalp)
  kazanma: 'sesler/kazanma.mp3', // bölüm kazanılınca (sonuç penceresi)
};
const MUSTERI_DOSYALARI: Record<KisiSesi, Record<MusteriAni, string>> = {
  kadin: { memnun: 'sesler/kadin-memnun.mp3', gitti: 'sesler/kadin-gitti.mp3' },
  erkek: { memnun: 'sesler/erkek-memnun.mp3', gitti: 'sesler/erkek-gitti.mp3' },
  cocuk: { memnun: 'sesler/cocuk-memnun.mp3', gitti: 'sesler/cocuk-gitti.mp3' },
};
// Sipariş sesinin duyulan kısmı (sn; dosya 0,85 sn, sonu sönüm): müşteri sesi bundan önce başlamaz.
const SIPARIS_DUYULAN_SN = 0.6;
// Bu süre içinde gelen ikinci sipariş sesi çalmaz (sn): aynı anda dolan siparişler tek ses verir.
const SIPARIS_ARALIK_SN = 0.25;
// Kesilen müşteri sesi bu sürede kısılır (sn; birden susunca çıt sesi çıkar).
const KISILMA_SN = 0.08;

// Titreşim süreleri (milisaniye; titreşim, ara, titreşim ...). Onaylı (Kemal, 8 Aralık 2026; tasarım belgesi 0.66).
// Sütuna dokunma titreşimsiz (Kemal, 8 Aralık); dokunmada yalnız efekt sesi çalar.
// Eşleşme = müşterinin siparişi tamamen dolunca (kalp çıkınca); kısmi teslimde çalmaz. 18 ms dokunuş,
// 30 ms ara, 28 ms biraz daha dolgun ikinci dokunuş; toplam 76 ms. İkinci vuruşun biraz uzun olması
// "tamam" hissi verir; 20 ms'nin altı bazı telefonlarda hissedilmez, 100 ms'yi geçmek abartılı olur.
// Kazanma = bölüm kazanılınca belirgin ama abartısız kutlama; Cards Club'ın kazanma deseniyle aynı
// (30 ms, 50 ms ara, 30 ms, 50 ms ara, 70 ms; toplam 230 ms). Bölüm kaybında titreşim yok.
// Hepsi yalnız Ayarlar → Titreşim'e bağlı; "Animasyonları azalt" açıkken de çalışır.
type TitresimOlayi = Exclude<SesOlayi, 'dokunma'>;
const TITRESIM: Record<TitresimOlayi, number[]> = {
  eslesme: [18, 30, 28],
  kazanma: [30, 50, 30, 50, 70],
};

let ayar: Ayarlar | null = null;
let baskaMuzik = false; // başka uygulamanın müziği çalıyor: oyunun müziği susar (src/baskaMuzik.ts)

// Oyun açılınca ayarlar buraya bağlanır; ayar değişince aynı nesne güncellendiği için yeniden bağlamak gerekmez.
export function sesAyarlariniBagla(a: Ayarlar): void {
  ayar = a;
}

const seviye = () => Math.max(0, Math.min(1, (ayar?.sesSeviyesi ?? 100) / 100));

const efektAcik = () => !!ayar && ayar.efekt && seviye() > 0;
const muzikAcik = () => !!ayar && ayar.muzik && seviye() > 0 && !baskaMuzik;

// ---------- Efektler (Web Audio) ----------
let baglam: AudioContext | null = null;
let baglamYok = false; // tarayıcı desteklemiyor ya da açılamadı
const sesler = new Map<string, AudioBuffer>();
let efektlerIniyor = false;
let sonSiparis = -Infinity; // son sipariş sesinin başladığı an (baglam.currentTime)
let kazanmaBitis = -Infinity; // kazanma sesinin biteceği an
// Tek müşteri kanalı: aynı anda en çok bir müşteri sesi.
let musteriKanali: { kaynak: AudioBufferSourceNode; kazanc: GainNode; an: MusteriAni; basla: number; bitis: number } | null = null;

async function sesYukle(b: AudioContext, yol: string): Promise<void> {
  try {
    const cevap = await fetch(yol);
    if (!cevap.ok) return;
    sesler.set(yol, await b.decodeAudioData(await cevap.arrayBuffer()));
  } catch {
    // Dosya inmedi ya da çözülemedi: o ses çalmaz, oyun sürer.
  }
}

// Ses bağlamını açar; efekt dosyalarını bir kez indirir, müziği başlatır; duraklamışsa uyandırır. Tarayıcı sesi yalnız dokunuşla açar,
// bu yüzden main.ts her dokunuşta çağırır (arama ya da ekran kilidi sonrası da böyle geri gelir). Kapalı
// kanalın dosyaları indirilmez.
export function sesiHazirla(): void {
  if (!(efektAcik() || muzikAcik()) || baglamYok || bekleme.size > 0) return;
  try {
    if (!baglam) {
      if (typeof AudioContext === 'undefined') {
        baglamYok = true;
        return;
      }
      // iPhone (Safari 16.4+): başka uygulamanın müziğiyle birlikte çal, onu durdurma.
      const oturum = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (oturum) oturum.type = 'ambient';
      baglam = new AudioContext();
      if (muzikAcik()) muzikCal(baglam, seviye());
    }
    if (efektAcik() && !efektlerIniyor) {
      efektlerIniyor = true;
      const yollar = [...Object.values(EFEKT_DOSYALARI), ...Object.values(MUSTERI_DOSYALARI).flatMap((d) => Object.values(d))];
      for (const yol of yollar) void sesYukle(baglam, yol);
    }
    if (baglam.state !== 'running') void baglam.resume().catch(() => {});
  } catch {
    baglamYok = !baglam;
  }
}

// Bütün sesler olduğu yerde durur, neden kalkınca oradan sürer: telefon yan (src/dikTut.ts), oyun arka planda,
// reklam ekranda (src/reklam.ts). Birkaç neden birden olabilir; hepsi kalkınca ses döner.
type Bekleme = 'yan' | 'arka' | 'reklam';
const bekleme = new Set<Bekleme>();
export function sesBeklet(neden: Bekleme, b: boolean): void {
  if (b) bekleme.add(neden);
  else bekleme.delete(neden);
  if (bekleme.size > 0) void baglam?.suspend().catch(() => {});
  else if (baglam && (efektAcik() || muzikAcik())) void baglam.resume().catch(() => {});
}

// Açılışta bir kez (src/main.ts). Oyun arka plana geçince ses durur; dönünce önce başka uygulamanın müzik çalıp
// çalmadığına bakılır (oyun bu sırada sessiz), sonra ses uyanır.
export function sesKur(): void {
  let sira = 0;
  let gizlendi = 0;
  const sor = async () => {
    const benim = ++sira;
    const caliyor = await baskaMuzikCaliyor();
    if (benim !== sira) return;
    baskaMuzik = caliyor;
    sesBeklet('arka', false);
    if (baglam) muzikGuncelle(); // ilk dokunuştan önce hiçbir şey açılmaz, inmez
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      sira++;
      gizlendi = Date.now();
      sesBeklet('arka', true);
      // Bir saniyeden kısa ayrılıkta sorulmaz: oyunun kendi sesi telefonda henüz kapanmamış olabilir.
    } else if (Date.now() - gizlendi < 1000) sesBeklet('arka', false);
    else void sor();
  });
  bekleme.add('arka'); // ilk cevap gelene kadar ses açılmaz (yalnız telefon paketinde birkaç milisaniye)
  void sor();
}

// Sesi `an`da başlatır. Ses kapalı, bağlam uyuyor ya da dosya hazır değilse null (sonradan geç çalmasın).
function baslat(yol: string, an: number) {
  const ses = sesler.get(yol);
  if (!baglam || baglam.state !== 'running' || !ses) return null;
  try {
    const kaynak = baglam.createBufferSource();
    const kazanc = baglam.createGain();
    kaynak.buffer = ses;
    kazanc.gain.value = seviye();
    kaynak.connect(kazanc).connect(baglam.destination);
    kaynak.start(an);
    return { kaynak, kazanc, basla: an, bitis: an + ses.duration };
  } catch {
    return null; // Çalınamadı; oyun sessiz sürer.
  }
}

// Süren (ya da sırada bekleyen) müşteri sesini yumuşakça susturur.
function musteriSesiniKis(): void {
  if (!baglam || !musteriKanali) return;
  const { kaynak, kazanc, basla, bitis } = musteriKanali;
  musteriKanali = null;
  const simdi = baglam.currentTime;
  if (bitis <= simdi) return;
  if (basla >= simdi) {
    kaynak.stop(simdi); // henüz duyulmadı: hiç çalmaz
    return;
  }
  kazanc.gain.setValueAtTime(kazanc.gain.value, simdi);
  kazanc.gain.linearRampToValueAtTime(0, simdi + KISILMA_SN);
  kaynak.stop(simdi + KISILMA_SN);
}

// Efekt sesi: efekt kapalıysa, seviye 0'sa ya da dosya yoksa sessiz kalır.
export function efektCal(olay: SesOlayi): void {
  if (!efektAcik()) return;
  sesiHazirla();
  if (!baglam) return;
  const simdi = baglam.currentTime;
  if (olay === 'eslesme' && simdi - sonSiparis < SIPARIS_ARALIK_SN) return;
  const calan = baslat(EFEKT_DOSYALARI[olay], simdi);
  if (!calan) return;
  if (olay === 'dokunma') return;
  // Sipariş ve kazanma sesi müşteri sesinin üstüne binmez: müşteri sesi kısılır.
  musteriSesiniKis();
  if (olay === 'eslesme') sonSiparis = simdi;
  else kazanmaBitis = calan.bitis;
}

// Müşteri ayrılırken kendi sesi: memnunsa ya da sıkılıp gidiyorsa. Sipariş sesinin duyulan kısmı bitmeden
// başlamaz. Aynı anda tek müşteri sesi çalar; sonraki atlanır, yalnız sıkılan müşteri memnun sesini keser.
export function musteriSesi(kisi: KisiSesi | undefined, an: MusteriAni): void {
  if (!kisi || !efektAcik()) return;
  sesiHazirla();
  if (!baglam) return;
  const simdi = baglam.currentTime;
  if (simdi < kazanmaBitis) return;
  if (musteriKanali && musteriKanali.bitis > simdi) {
    if (an !== 'gitti' || musteriKanali.an === 'gitti') return;
    musteriSesiniKis();
  }
  const calan = baslat(MUSTERI_DOSYALARI[kisi][an], Math.max(simdi, sonSiparis + SIPARIS_DUYULAN_SN));
  if (calan) musteriKanali = { ...calan, an };
}

// Titreşim: ayarda kapalıysa ya da telefon desteklemiyorsa hiçbir şey olmaz.
export function titret(olay: TitresimOlayi): void {
  if (IPHONE && ayar?.titresim) return iphoneTitret(TITRESIM[olay]);
  if (!ayar || !ayar.titresim || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(TITRESIM[olay]);
  } catch {
    // Titreşim yoksa sessizce geçilir.
  }
}

// Olay: ses ve titreşim birlikte (sütuna dokunma titreşimsiz; orada yalnız efektCal çağrılır).
export function geriBildirim(olay: TitresimOlayi): void {
  efektCal(olay);
  titret(olay);
}

// Arka müzik (src/muzik.ts): Ayarlar → Müzik açıksa ve telefonda başka müzik çalmıyorsa döner. Ayar ya da seviye
// değişince çağrılır; hemen geçerli olur.
export function muzikGuncelle(): void {
  if (muzikAcik()) sesiHazirla();
  if (baglam && muzikAcik()) muzikCal(baglam, seviye());
  else muzikSustur();
}
