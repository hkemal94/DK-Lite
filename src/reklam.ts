// Ödüllü reklam (Kemal, 14 Aralık 2026; tasarım belgesi 0.79, 0.81; docs/magaza/admob-adimlari.md).
// Oyun ücretsiz; yalnız isteğe bağlı ödüllü reklam, zorunlu reklam yok. Dört ödül, dört ayrı reklam
// birimi: 1 yardımcı, para, 1 can, ikinci şans (+5 hamle). Reklam yalnız oyuncu düğmeye basınca açılır.
//
// - Play paketinde (Capacitor, telefonda) reklam AdMob'dan gelir (@capacitor-community/admob).
//   Açılışta önce Google'ın onay aracı (UMP) çalışır: AB'deki oyuncuya onay formu çıkar; onay
//   bilgisi "reklam istenebilir" demeden reklam kütüphanesi başlatılmaz, reklam istenmez.
// - Türkiye'deki oyuncuya (Avrupa formu çıkmıyorsa) ilk açılışta oyunun kendi onay penceresi çıkar
//   (Kemal, 15 Aralık 2026; src/reklamOnayiTr.ts): izin yoksa reklam kişiselleştirilmemiş istenir (npa).
// - Kişiselleştirme kuralı (Kemal, 22 Aralık 2026; tasarım belgesi 1.04): kişiselleştirilmiş reklam yalnız izin formu
//   gösterilen yerde ve oyuncu izin verdiyse. İzin sorulmayan bütün öbür ülkelerde (Brezilya ve Hindistan dahil) ve
//   ülke anlaşılamayınca reklam "npa" istenir. Denetim: araclar/reklam-kurali-denetimi.mjs (her derlemede).
// - Kendiliğinden açılan, araya giren ya da ekranda duran (banner) reklam yok ve eklenmez (Kemal, 22 Aralık 2026).
// - Web sürümünde reklam yok (Kemal, 9 Aralık 2026): aynı düğmeler reklam açmadan ödülü verir;
//   günlük sınır ve bekleme süresi aynı. Web'de onay formu ve "Gizlilik seçenekleri" de yok.
//
// Reklam birimleri: geliştirmede ve web'de Google'ın herkese açık test birimi; gerçek kimlikler
// yalnız mağaza derlemesinde (.env.magaza, `npm run build:magaza`). Derlemenin sonunda
// araclar/reklam-denetimi.mjs pakette yanlış kimlik kalmadığını denetler.
//
// Sınırlar (günde en çok, iki ödül arası bekleme, bölümde en çok) ayar dosyasında, DENEME:
// src/veri/oyun-ayarlari.json → "reklam". Ajansın önerisi; Kemal onaylayınca kesinleşir.

import { Capacitor } from '@capacitor/core';
import AYAR from './veri/oyun-ayarlari.json';
import { sesBeklet } from './ses';
import { simdi } from './tarih';
import { trOnayAcik, trOnayOku, trOnayPenceresi, turkiyede } from './reklamOnayiTr';

export type OdulTuru = 'yardimci' | 'para' | 'can' | 'ekHamle';
const TURLER: OdulTuru[] = ['yardimci', 'para', 'can', 'ekHamle'];

// DENEME (tasarım belgesi 0.81): Kemal onaylayınca kesinleşir.
const SINIR = AYAR.reklam;
export const REKLAM_PARASI: number = SINIR.para.miktar; // DENEME
export const EK_HAMLE_BOLUMDE: number = SINIR.ekHamle.bolumdeEnCok; // DENEME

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
      if (h && typeof h.gun === 'string') bellek = { gun: h.gun, sayi: h.sayi ?? {}, son: h.son ?? {} };
    } catch {
      // okunamadı: sayılar sıfırdan
    }
  }
  if (bellek.gun !== gun) bellek = { gun, sayi: {}, son: bellek.son };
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
  const son = s.son[tur] ?? 0;
  return Date.now() - son >= x.aradaDk * 60 * 1000;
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
// Türkiye akışı: Avrupa formu yokken Türkiye'deki oyuncu; oyunun kendi penceresi sorar.
let trAkisi = false;
// Reklam "npa" (kişiselleştirilmemiş) mi istensin. Baştan evet; yalnız izin formu cevaplanınca hayır olabilir.
let kisisellestirmeYok = true;
// İzin değişince eski izinle yüklenmiş reklamlar atılır; yüklenmekte olan da sayılmaz.
let yuklemeSurumu = 0;
const hazir = new Set<OdulTuru>();
const yukleniyor = new Set<OdulTuru>();
let gosteriliyor = false;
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
  return reklamIstenebilir && hazir.has(tur) && !gosteriliyor;
}

// Oyunun üstünde reklam ya da onay sorusu mu var. Reklam ekranı saydam bir pencere sayıldığı için telefon oyuna
// "arka plandasın" demez; oyunun saati bu bilgiyle durur (src/oyun.ts), müşteri sorunun arkasında sıkılmaz.
export function oyununUstuKapali(): boolean {
  return gosteriliyor || formAcik || trOnayAcik();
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

// Ödülü ister: web'de hemen verir; telefonda reklamı gösterir. Oyuncu reklamı sonuna kadar
// izlerse true; yarıda kapatırsa ya da reklam gelmezse false (ödül yok). Ödül kazanıldığında reklam hâlâ ekrandadır:
// cevap ancak reklam kapanınca döner, yoksa oyun ve müzik reklamın arkasında başlar.
export async function odulIste(tur: OdulTuru): Promise<boolean> {
  if (!sinirUygun(tur)) return false;
  if (!TELEFONDA) {
    say(tur);
    return true;
  }
  if (!admob || !reklamIstenebilir || !hazir.has(tur) || gosteriliyor) return false;
  gosteriliyor = true;
  hazir.delete(tur);
  let odullendi = false;
  sesBeklet('reklam', true); // reklam boyunca oyunun sesi ve müziği susar
  let bitti = false;
  let donus: OneDonus | null = null;
  let dinleyici: { remove(): Promise<void> } | null = null;
  try {
    let kapandi = () => {};
    const kapanis = new Promise<void>((coz) => (kapandi = coz));
    dinleyici = await admob.AdMob.addListener(admob.RewardAdPluginEvents.Dismissed, () => kapandi());
    donus = await oneDonusuDinle(admob);
    const reklam = admob.AdMob.showRewardVideoAd({ adId: BIRIMLER[tur] }).then(() => {
      if (bitti) return; // oyun sürdükten sonra gelen haber sayılmaz
      odullendi = true;
      say(tur);
      return kapanis;
    });
    // Kapanma haberi gelmezse oyunun ekranının öne dönmesi yeter: ödül kazanıldıysa verilir, kazanılmadıysa verilmez.
    await Promise.race([reklam, donus.dondu]);
  } catch {
    // yarıda kapandı ya da gösterilemedi: ödül yok
  } finally {
    bitti = true;
    donus?.birak();
    void dinleyici?.remove();
    sesBeklet('reklam', false);
    gosteriliyor = false;
    void yukle(tur);
    haberVer();
  }
  return odullendi;
}

async function yukle(tur: OdulTuru): Promise<void> {
  if (!admob || !reklamIstenebilir || hazir.has(tur) || yukleniyor.has(tur)) return;
  yukleniyor.add(tur);
  const surum = yuklemeSurumu;
  try {
    await admob.AdMob.prepareRewardVideoAd({ adId: BIRIMLER[tur], isTesting: !GERCEK, npa: kisisellestirmeYok });
    if (surum !== yuklemeSurumu) {
      // Bu arada izin değişti: reklam yeni izinle baştan istenir.
      window.setTimeout(() => void yukle(tur), 0);
      return;
    }
    hazir.add(tur);
    haberVer();
  } catch {
    // Yüklenemedi (internet yok, reklam yok): bir süre sonra yeniden denenir; düğme görünmez.
    window.setTimeout(() => void yukle(tur), YENIDEN_DENEME_MS);
  } finally {
    yukleniyor.delete(tur);
  }
}
// Yüklenemeyen reklam bir dakika sonra yeniden denenir (teknik bekleme; oyun dengesine girmez).
const YENIDEN_DENEME_MS = 60 * 1000;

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

function onayIsle(bilgi: { canRequestAds: boolean; privacyOptionsRequirementStatus: string; status: string }): void {
  reklamIstenebilir = bilgi.canRequestAds;
  gizlilikGerekli = bilgi.privacyOptionsRequirementStatus === 'REQUIRED';
  // Avrupa formu (ya da Google'ın başka bir mesajı) yoksa ve oyuncu Türkiye'deyse oyunun kendi onayı geçerli.
  trAkisi = !gizlilikGerekli && turkiyede();
  // Avrupa: form cevaplandıysa (OBTAINED) "npa" zorlanmaz; oyuncu formda reddettiyse kişiselleştirmeyi Google'ın
  // kütüphanesi formun kaydına (TCF) bakarak kendisi kapatır. Türkiye: saklanan cevap. Başka her yerde "npa".
  if (gizlilikGerekli) kisisellestirmeYok = bilgi.status !== 'OBTAINED';
  else kisisellestirmeYok = !(trAkisi && trOnayOku() === 'izin');
}

// İzin değişince: eski izinle yüklenmiş (ve yüklenmekte olan) reklamlar atılır.
function eskiReklamlariAt(): void {
  yuklemeSurumu++;
  hazir.clear();
}
function trOnayUygula(onay: 'izin' | 'yok'): void {
  const yeni = onay !== 'izin';
  if (yeni === kisisellestirmeYok) return;
  kisisellestirmeYok = yeni;
  eskiReklamlariAt();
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
  for (const tur of TURLER) void yukle(tur);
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
    if (trAkisi && reklamIstenebilir) {
      // Türkiye: cevap yoksa ilk açılışta sorulur; cevap gelene kadar reklam istenmez.
      kisisellestirmeYok = (trOnayOku() ?? (await trOnayPenceresi())) !== 'izin';
    }
    await reklamKutuphanesiniBaslat(m);
  } catch {
    // Onay bilgisi gelmedi (ör. internet yok): reklam istenmez, oyun oynanır. Bir süre sonra yeniden denenir; internet
    // sonradan gelirse ödül düğmeleri uygulama kapatılıp açılmadan görünür.
    reklamIstenebilir = false;
    window.setTimeout(() => void reklamBaslat(), YENIDEN_DENEME_MS);
  }
  haberVer();
}

// Ayarlar → Hakkında → "Gizlilik seçenekleri": yalnız gerektiğinde (AB'deki oyuncu; Türkiye'deki oyuncu) görünür.
export function gizlilikSecenegiGerekli(): boolean {
  return TELEFONDA && (gizlilikGerekli || (trAkisi && reklamIstenebilir));
}

// Oyuncu onayını sonradan değiştirir; dönünce onay bilgisi yenilenir (geri çekilirse reklam istenmez).
export async function gizlilikSecenekleriAc(): Promise<void> {
  if (!admob) return;
  const m = admob;
  if (trAkisi) {
    // Türkiye: oyunun kendi penceresi yeniden açılır; izin değiştiyse reklamlar yeni izinle istenir.
    trOnayUygula(await trOnayPenceresi());
    await reklamKutuphanesiniBaslat(m).catch(() => undefined);
    haberVer();
    return;
  }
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
