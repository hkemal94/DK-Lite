// Ödüllü reklam (Kemal, 14 Aralık 2026; tasarım belgesi 0.79, 0.81; docs/magaza/admob-adimlari.md).
// Oyun ücretsiz; yalnız isteğe bağlı ödüllü reklam, zorunlu reklam yok. Dört ödül, dört ayrı reklam
// birimi: 1 yardımcı, para, 1 can, ikinci şans (+5 hamle). Reklam yalnız oyuncu düğmeye basınca açılır.
//
// - Play paketinde (Capacitor, telefonda) reklam AdMob'dan gelir (@capacitor-community/admob).
//   Açılışta önce Google'ın onay aracı (UMP) çalışır: AB'deki oyuncuya onay formu çıkar; onay
//   bilgisi "reklam istenebilir" demeden reklam kütüphanesi başlatılmaz, reklam istenmez.
// - Kişiselleştirilmiş reklam hiçbir ülkede istenmez (Kemal, 24 Aralık 2026; tasarım belgesi 1.19): her istek "npa",
//   Avrupa'da formda izin verilse de. Google'ın formu kalır: Avrupa'da kişiselleştirilmemiş reklam da onay ister.
//   Türkiye'nin penceresi yalnız kişiselleştirmeyi sorduğu için kalktı. Denetim: araclar/reklam-kurali-denetimi.mjs.
// - Kendiliğinden açılan, araya giren ya da ekranda duran (banner) reklam yok ve eklenmez (Kemal, 22 Aralık 2026).
// - Web sürümünde reklam yok (Kemal, 9 Aralık 2026): aynı düğmeler reklam açmadan ödülü verir;
//   günlük sınır ve bekleme süresi aynı. Web'de onay formu ve "Gizlilik seçenekleri" de yok.
//
// Reklam birimleri: geliştirmede ve web'de Google'ın herkese açık test birimi; gerçek kimlikler
// yalnız mağaza derlemesinde (.env.magaza, `npm run build:magaza`). Derlemenin sonunda
// araclar/reklam-denetimi.mjs pakette yanlış kimlik kalmadığını denetler.
//
// Sınırlar (günde en çok, iki ödül arası bekleme, bölümde en çok) ayar dosyasında: src/veri/oyun-ayarlari.json →
// "reklam"; onaylı (Kemal, 24 Aralık 2026).

import { Capacitor } from '@capacitor/core';
import AYAR from './veri/oyun-ayarlari.json';
import { saatGeriAlindiysa } from './saat';
import { sesBeklet } from './ses';
import { simdi } from './tarih';

export type OdulTuru = 'yardimci' | 'para' | 'can' | 'ekHamle';
const TURLER: OdulTuru[] = ['yardimci', 'para', 'can', 'ekHamle'];

const SINIR = AYAR.reklam;
export const REKLAM_PARASI: number = SINIR.para.miktar;
export const EK_HAMLE_BOLUMDE: number = SINIR.ekHamle.bolumdeEnCok;

// Telefon paketinde mi (web'de false: reklam yok, ödül reklamsız).
export const TELEFONDA: boolean = Capacitor.isNativePlatform();

// Mağaza derlemesi mi (derleme anında sabitlenir; .env.magaza → VITE_REKLAM=gercek).
const GERCEK: boolean = import.meta.env.VITE_REKLAM === 'gercek';

// Google'ın herkese açık Android test ödüllü reklam birimi (geliştirme ve web).
const TEST_BIRIMI = 'ca-app-pub-3940256099942544/5224354917';
const BIRIMLER: Record<OdulTuru, string> = GERCEK
  ? {
      yardimci: import.meta.env.VITE_ADMOB_ODUL_YARDIMCI ?? '',
      para: import.meta.env.VITE_ADMOB_ODUL_PARA ?? '',
      can: import.meta.env.VITE_ADMOB_ODUL_CAN ?? '',
      ekHamle: import.meta.env.VITE_ADMOB_ODUL_EK_HAMLE ?? '',
    }
  : { yardimci: TEST_BIRIMI, para: TEST_BIRIMI, can: TEST_BIRIMI, ekHamle: TEST_BIRIMI };

// ---------- Günlük sınır ve bekleme (telefonda saklanır) ----------

const ANAHTAR = 'dk-lite-reklam';
interface Sayac {
  gun: string; // "YYYY-AA-GG": telefonun günü; değişince sayılar sıfırlanır (gece yarısı)
  sayi: Partial<Record<OdulTuru, number>>;
  son: Partial<Record<OdulTuru, number>>; // son ödülün anı (ms)
  ileri?: Partial<Record<OdulTuru, number>>; // telefonun saati geri alındıysa son ödülün eski anı (src/saat.ts)
  ileriGun?: string; // telefonun tarihi geri alındıysa sayıların ait olduğu eski gün
}
let bellek: Sayac | null = null;

function bugun(): string {
  const d = simdi();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function oku(): Sayac {
  const gun = bugun();
  if (!bellek) {
    bellek = { gun, sayi: {}, son: {} };
    try {
      const h = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as Partial<Sayac> | null;
      if (h && typeof h.gun === 'string') bellek = { gun: h.gun, sayi: h.sayi ?? {}, son: h.son ?? {}, ileri: h.ileri, ileriGun: h.ileriGun };
    } catch {
      // okunamadı: sayılar sıfırdan
    }
  }
  if (gun < bellek.gun) {
    // Tarih geri alındı: günün sayıları sıfırlanmaz. Tarih yerine gelince de aynı günün sayıları sürer.
    const ileriGun = bellek.ileriGun && bellek.ileriGun > bellek.gun ? bellek.ileriGun : bellek.gun;
    yaz({ ...bellek, gun, ileriGun });
  } else if (gun > bellek.gun) {
    const { ileriGun, ...kalan } = bellek;
    if (gun === ileriGun) bellek = { ...kalan, gun };
    else bellek = { ...kalan, gun, sayi: {}, ...(ileriGun && ileriGun > gun ? { ileriGun } : {}) };
  }
  return bellek;
}

function yaz(s: Sayac): void {
  bellek = s;
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(s));
  } catch {
    // saklanamadı: bu açılış boyunca bellekte
  }
}

// Sınır ve bekleme izin veriyor mu (reklamın hazır olup olmadığına bakmaz).
function sinirUygun(tur: OdulTuru): boolean {
  const s = oku();
  const x = SINIR[tur];
  if ((s.sayi[tur] ?? 0) >= x.gundeEnCok) return false;
  const an = Date.now();
  const son = s.son[tur] ?? 0;
  const y = saatGeriAlindiysa(son, s.ileri?.[tur], an);
  if (y.an !== son || y.ileri !== s.ileri?.[tur]) {
    s.son[tur] = y.an;
    s.ileri = { ...s.ileri, [tur]: y.ileri };
    yaz(s);
  }
  return an - y.an >= x.aradaDk * 60 * 1000;
}

function say(tur: OdulTuru): void {
  const s = oku();
  s.sayi[tur] = (s.sayi[tur] ?? 0) + 1;
  s.son[tur] = Date.now();
  yaz(s);
}

// ---------- Telefonda: onay (UMP) ve reklam ----------

type AdMobModulu = typeof import('@capacitor-community/admob');
let admob: AdMobModulu | null = null;
let reklamIstenebilir = false;
let gizlilikGerekli = false;
// İzin değişince eski izinle yüklenmiş reklamlar atılır; yüklenmekte olan da sayılmaz.
let yuklemeSurumu = 0;
// Reklam birimine göre tutulur: eklenti her birim için tek reklam saklar (geliştirmede dört ödül aynı test birimidir; biri
// gösterilince öbürleri de hazır sayılmaz).
const hazir = new Set<string>();
const yukleniyor = new Set<string>();
let gosteriliyor = false;
// Ekrandaki reklam kapanınca çözülür: reklam açıkken yeni reklam yüklenmez (aşağıda "Yüklemek").
let gosterimSonu: Promise<void> = Promise.resolve();
let formAcik = false; // Google'ın onay formu ya da gizlilik seçenekleri ekranda
const dinleyiciler: (() => void)[] = [];

// Reklamın hazır olma durumu değişince (ör. yüklendi) ekran düğmeleri yeniden çizilsin diye.
export function reklamDinle(fn: () => void): void {
  dinleyiciler.push(fn);
}
function haberVer(): void {
  for (const fn of dinleyiciler) fn();
}

// Ödül düğmesi görünsün mü: sınır uygun ve (web'de her zaman, telefonda reklam hazırsa).
// Reklam hazır değilse, internet yoksa ya da onay reklam istemeye izin vermiyorsa düğme görünmez.
export function odulAlinabilir(tur: OdulTuru): boolean {
  if (!sinirUygun(tur)) return false;
  if (!TELEFONDA) return true;
  return reklamIstenebilir && hazir.has(BIRIMLER[tur]) && !gosteriliyor;
}

// Oyunun üstünde reklam ya da onay formu mu var. Reklam ekranı saydam bir pencere sayıldığı için telefon oyuna
// "arka plandasın" demez; oyunun saati bu bilgiyle durur (src/oyun.ts), müşteri sorunun arkasında sıkılmaz.
export function oyununUstuKapali(): boolean {
  return gosteriliyor || formAcik;
}

// Reklamın kapanma haberi kaybolursa (ör. reklam açıkken oyunun simgesine basılınca Android reklam ekranını kapatır)
// oyun duraklı kalmasın (tasarım belgesi 1.18). Süreye değil Android'in işaretine bakılır: reklam ayrı bir ekrandır; o
// üstteyken oyunun ekranı durur ("pause"), ancak üstü yeniden açılınca döner ("resume"). Ana ekrana çıkıp dönünce
// reklamın ekranı öne gelir, oyuna "resume" gelmez. Reklam göründüğünde oyunun ekranı durmamışsa reklam ayrı ekran
// değildir: dönüş işareti kapandı sayılmaz, yalnız kapanma haberi beklenir.
interface OneDonus {
  dondu: Promise<void>;
  birak(): void;
}
// Ekran döndükten sonra, yolda olan ödül ya da kapanma haberi için kısa bekleme (teknik değer).
const HABER_BEKLEME_MS = 3000;
async function oneDonusuDinle(m: AdMobModulu): Promise<OneDonus> {
  let dondur = () => {};
  const dondu = new Promise<void>((coz) => (dondur = coz));
  const birakilacak: { remove(): Promise<void> }[] = [];
  let durdu = false;
  let ayriEkran = false;
  let sayac = 0;
  try {
    const { App } = await import('@capacitor/app');
    birakilacak.push(
      await App.addListener('pause', () => {
        durdu = true;
        window.clearTimeout(sayac);
      }),
      await m.AdMob.addListener(m.RewardAdPluginEvents.Showed, () => (ayriEkran = durdu)),
      await App.addListener('resume', () => {
        durdu = false;
        if (ayriEkran) sayac = window.setTimeout(dondur, HABER_BEKLEME_MS);
      }),
    );
  } catch {
    // dinlenemedi: yalnız kapanma haberi beklenir
  }
  return {
    dondu,
    birak: () => {
      window.clearTimeout(sayac);
      for (const d of birakilacak) void d.remove();
    },
  };
}

// Ödül isteğinin sonucu. "odul": reklam sonuna kadar izlendi, ödül bir kez sayıldı. "kapandi": reklam açıldı, oyuncu yarıda
// kapattı (ödül yok). "yok": reklam açılamadı (hazır değil, sınır dolu, eklenti göstermeyi reddetti); düğme "Reklam şu an yok." yazar.
export type OdulSonucu = 'odul' | 'kapandi' | 'yok';

// Ödülü ister: web'de hemen verir; telefonda reklamı gösterir. Ödül kazanıldığında reklam hâlâ ekrandadır:
// cevap ancak reklam kapanınca döner, yoksa oyun ve müzik reklamın arkasında başlar.
// Aynı anda tek reklam: reklam açılırken gelen ikinci istek (çift dokunuş) "yok" döner, ödül bir kez verilir.
export async function odulIste(tur: OdulTuru): Promise<OdulSonucu> {
  if (!sinirUygun(tur)) return 'yok';
  if (!TELEFONDA) {
    say(tur);
    return 'odul';
  }
  const birim = BIRIMLER[tur];
  if (!admob || !reklamIstenebilir || !hazir.has(birim) || gosteriliyor) return 'yok';
  gosteriliyor = true;
  hazir.delete(birim);
  let gosterimBitti = () => {};
  gosterimSonu = new Promise<void>((coz) => (gosterimBitti = coz));
  let odullendi = false;
  let acildi = false;
  sesBeklet('reklam', true); // reklam boyunca oyunun sesi ve müziği susar
  let bitti = false;
  let donus: OneDonus | null = null;
  const dinleyiciler: { remove(): Promise<void> }[] = [];
  try {
    let kapandi = () => {};
    const kapanis = new Promise<void>((coz) => (kapandi = coz));
    dinleyiciler.push(
      await admob.AdMob.addListener(admob.RewardAdPluginEvents.Dismissed, () => kapandi()),
      await admob.AdMob.addListener(admob.RewardAdPluginEvents.Showed, () => (acildi = true)),
    );
    donus = await oneDonusuDinle(admob);
    const reklam = admob.AdMob.showRewardVideoAd({ adId: birim }).then(() => {
      if (bitti) return; // oyun sürdükten sonra gelen haber sayılmaz
      odullendi = true;
      say(tur);
      return kapanis;
    });
    // Kapanma haberi gelmezse oyunun ekranının öne dönmesi yeter: ödül kazanıldıysa verilir, kazanılmadıysa verilmez.
    await Promise.race([reklam, donus.dondu]);
  } catch {
    // yarıda kapandı ya da gösterilemedi (eklenti reklamı bulamadı, Google göstermedi): ödül yok
  } finally {
    bitti = true;
    donus?.birak();
    for (const d of dinleyiciler) void d.remove();
    sesBeklet('reklam', false);
    gosteriliyor = false;
    gosterimBitti();
    void yukle(birim); // gösterilen ya da gösterilemeyen reklamın yerine hemen yenisi istenir
    haberVer();
  }
  return odullendi ? 'odul' : acildi ? 'kapandi' : 'yok';
}

// ---------- Yüklemek ----------
// Reklamlar TEKER TEKER yüklenir, reklam ekrandayken yüklenmez (30 Aralık 2026; tasarım belgesi 1.29). Önlem: eklenti
// (@capacitor-community/admob 9.0.1) yüklenen reklamları iş parçacığı güvenli olmayan bir tabloda saklıyor, Google'ın kitaplığı
// "yüklendi" haberini arka plan iş parçacıklarında veriyor. Dört birim aynı anda yüklenirken iki haber aynı ana gelirse biri
// tablodan düşebilir: oyun reklamı hazır sanar, eklenti "No Reward Video Ad can be shown" diye reddeder. Android 15 denemesinde
// bir kez görülen açılmayan reklamın en güçlü adayı budur; emülatörde üretilemedi, kanıtlanmadı. Sırayla yüklenince tabloya aynı
// anda iki yazı gelmez.
let yuklemeSirasi: Promise<void> = Promise.resolve();

function yukle(birim: string): Promise<void> {
  if (!admob || !reklamIstenebilir || hazir.has(birim) || yukleniyor.has(birim)) return Promise.resolve();
  yukleniyor.add(birim);
  const is = yuklemeSirasi.then(() => gosterimSonu).then(() => birYukle(birim));
  yuklemeSirasi = is;
  return is;
}

// Hata fırlatmaz (sıra kopmasın).
async function birYukle(birim: string): Promise<void> {
  const m = admob;
  const surum = yuklemeSurumu;
  let sayac = 0;
  try {
    if (!m || !reklamIstenebilir) return;
    const istek = m.AdMob.prepareRewardVideoAd({ adId: birim, isTesting: !GERCEK, npa: true }).then(() => {
      if (surum !== yuklemeSurumu) return; // bu arada izin değişti: eski izinle gelen reklam sayılmaz
      hazir.add(birim); // süre sınırından sonra gelen reklam da kullanılır
      haberVer();
    });
    // Hiç cevap gelmezse istek sonsuza kadar beklenmez; hata gibi sayılır, yeniden denenir.
    await Promise.race([istek, new Promise((_, red) => (sayac = window.setTimeout(red, YUKLEME_SINIRI_MS)))]);
    // İzin değiştiyse reklam yeni izinle baştan istenir.
    if (surum !== yuklemeSurumu) window.setTimeout(() => void yukle(birim), 0);
  } catch {
    // Yüklenemedi (internet yok, reklam yok, cevap yok): bir süre sonra yeniden denenir; düğme görünmez.
    window.setTimeout(() => void yukle(birim), YENIDEN_DENEME_MS);
  } finally {
    window.clearTimeout(sayac);
    yukleniyor.delete(birim);
  }
}
// Yüklenemeyen reklam bir dakika sonra yeniden denenir; bir istek en çok bir dakika beklenir (teknik beklemeler; oyun
// dengesine girmez).
const YENIDEN_DENEME_MS = 60 * 1000;
const YUKLEME_SINIRI_MS = 60 * 1000;

// Onay bilgisi: her açılışta güncellenir. Geliştirme derlemesinde (gerçek kimliksiz) telefon
// AB'deymiş gibi gösterilebilir: VITE_UMP_DENEME=ab ve VITE_UMP_TEST_CIHAZI=<telefonun test kimliği>
// (docs/magaza/admob-adimlari.md → 5B). Mağaza derlemesinde bu ikisi yoktur.
async function onayBilgisi(m: AdMobModulu) {
  if (!GERCEK && import.meta.env.VITE_UMP_DENEME === 'ab') {
    const cihaz = import.meta.env.VITE_UMP_TEST_CIHAZI;
    return m.AdMob.requestConsentInfo({
      debugGeography: m.AdmobConsentDebugGeography.EEA,
      testDeviceIdentifiers: cihaz ? [cihaz] : [],
    });
  }
  return m.AdMob.requestConsentInfo();
}

function onayIsle(bilgi: { canRequestAds: boolean; privacyOptionsRequirementStatus: string }): void {
  reklamIstenebilir = bilgi.canRequestAds;
  gizlilikGerekli = bilgi.privacyOptionsRequirementStatus === 'REQUIRED';
}

// İzin değişince: eski izinle yüklenmiş (ve yüklenmekte olan) reklamlar atılır.
function eskiReklamlariAt(): void {
  yuklemeSurumu++;
  hazir.clear();
}

let baslatildi = false;
async function reklamKutuphanesiniBaslat(m: AdMobModulu): Promise<void> {
  if (!reklamIstenebilir) return;
  if (!baslatildi) {
    // Reklam içerik sınıfı PG (Kemal, 14 Aralık 2026). tagForUnderAgeOfConsent hukuki kontrolde
    // (admob-adimlari.md → 5B.7): karar gelene kadar verilmez.
    await m.AdMob.initialize({
      initializeForTesting: !GERCEK,
      maxAdContentRating: m.MaxAdContentRating.ParentalGuidance,
    });
    baslatildi = true;
  }
  for (const birim of new Set(TURLER.map((tur) => BIRIMLER[tur]))) void yukle(birim);
}

// Google'ın formu ekrandayken oyunun saati durur.
async function formla<T>(ac: () => Promise<T>): Promise<T> {
  formAcik = true;
  try {
    return await ac();
  } finally {
    formAcik = false;
  }
}

// Açılışta (src/main.ts), olmazsa bir dakika arayla yeniden: web'de hiçbir şey yapmaz.
export async function reklamBaslat(): Promise<void> {
  if (!TELEFONDA) return;
  try {
    const m = await import('@capacitor-community/admob');
    admob = m;
    let bilgi = await onayBilgisi(m);
    if (bilgi.isConsentFormAvailable && bilgi.status === m.AdmobConsentStatus.REQUIRED) {
      bilgi = await formla(() => m.AdMob.showConsentForm());
    }
    onayIsle(bilgi);
    await reklamKutuphanesiniBaslat(m);
  } catch {
    // Onay bilgisi gelmedi (ör. internet yok): reklam istenmez, oyun oynanır. Bir süre sonra yeniden denenir; internet
    // sonradan gelirse ödül düğmeleri uygulama kapatılıp açılmadan görünür.
    reklamIstenebilir = false;
    window.setTimeout(() => void reklamBaslat(), YENIDEN_DENEME_MS);
  }
  haberVer();
}

// Ayarlar → Hakkında → "Gizlilik seçenekleri": yalnız Google'ın formu gerekiyorsa (Avrupa) görünür.
export function gizlilikSecenegiGerekli(): boolean {
  return TELEFONDA && gizlilikGerekli;
}

// Oyuncu onayını sonradan değiştirir; dönünce onay bilgisi yenilenir (geri çekilirse reklam istenmez).
export async function gizlilikSecenekleriAc(): Promise<void> {
  if (!admob) return;
  const m = admob;
  try {
    await formla(() => m.AdMob.showPrivacyOptionsForm());
    onayIsle(await m.AdMob.requestConsentInfo());
    eskiReklamlariAt(); // Avrupa formunda seçim değişmiş olabilir
    await reklamKutuphanesiniBaslat(m);
  } catch {
    // form açılamadı
  }
  haberVer();
}
