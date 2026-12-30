// Reklam kuralı denetimi (Kemal, 22 ve 24 Aralık 2026; tasarım belgesi 1.04, 1.19). Her derlemede çalışır, tutmazsa derleme durur.
//  1. Kişiselleştirilmiş reklam hiçbir ülkede istenmez: her istek "npa", formda izin verilse de.
//     src/reklam.ts gerçek kodu, AdMob'un taklidiyle ülke ülke açılır ve reklam isteğindeki npa değerine bakılır.
//     İnternet sonradan gelirse onay ve reklam yeniden denenir (Android'de, uygulama kapatılıp açılmadan).
//  2. Kendiliğinden açılan, araya giren ya da banner reklam yok: açılışta reklam gösterilmez; kodda yalnız
//     ödüllü reklam çağrısı var, o da tek yerde (odulIste).
//  3. Ödül kazanılınca oyun, reklam kapanana kadar beklemede kalır; yarıda kapanan reklam ödül vermez.
import { build } from 'esbuild';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const gecici = mkdtempSync(join(tmpdir(), 'dkl-reklam-'));
const hatalar = [];

const TAKLIT = {
  '@capacitor/core': 'export const Capacitor = { isNativePlatform: () => true }; export const registerPlugin = () => ({});',
  '@capacitor/app': 'export const App = { addListener: async () => ({ remove: async () => {} }) };',
  '@capacitor-community/admob': `
    const g = globalThis.TAKLIT;
    export const AdMob = {
      requestConsentInfo: async () => { if (g.internetYok) throw new Error('internet yok'); return g.bilgi; },
      showConsentForm: async () => { g.form++; return (g.bilgi = g.formSonucu); },
      showPrivacyOptionsForm: async () => { g.form++; },
      initialize: async () => {},
      prepareRewardVideoAd: async (o) => { g.istekler.push(o); },
      addListener: async (ad, fn) => { if (ad !== 'onRewardedVideoAdDismissed') return { remove: async () => {} }; g.dinleyen = fn; return { remove: async () => { g.dinleyen = null; } }; },
      showRewardVideoAd: async () => { g.gosterilen++; if (g.yaridaKapat) throw new Error('yarıda kapandı'); },
    };
    export const RewardAdPluginEvents = { Dismissed: 'onRewardedVideoAdDismissed', Showed: 'onRewardedVideoAdShowed' };
    export const AdmobConsentStatus = { REQUIRED: 'REQUIRED' };
    export const MaxAdContentRating = { ParentalGuidance: 'ParentalGuidance' };`,
};

const FORMSUZ = { status: 'NOT_REQUIRED', isConsentFormAvailable: false, canRequestAds: true, privacyOptionsRequirementStatus: 'NOT_REQUIRED' };
const AVRUPA_SORULACAK = { status: 'REQUIRED', isConsentFormAvailable: true, canRequestAds: false, privacyOptionsRequirementStatus: 'REQUIRED' };
const AVRUPA_CEVAPLI = { ...AVRUPA_SORULACAK, status: 'OBTAINED', canRequestAds: true };
const BILINMEYEN = { status: 'UNKNOWN', isConsentFormAvailable: false, canRequestAds: true, privacyOptionsRequirementStatus: 'UNKNOWN' };

// [durum, saat dilimi, telefonun dili, Google'ın onay bilgisi, saklanan Türkiye cevabı, beklenen npa (null: istek yok)]
const DURUMLAR = [
  ['Brezilya', 'America/Sao_Paulo', 'pt-BR', FORMSUZ, null, true],
  ['Hindistan', 'Asia/Kolkata', 'en-IN', FORMSUZ, null, true],
  ['Pakistan', 'Asia/Karachi', 'en-PK', FORMSUZ, null, true],
  ['ABD', 'America/New_York', 'en-US', FORMSUZ, null, true],
  ['Brezilya, telefonu Türkçe', 'America/Sao_Paulo', 'tr-TR', FORMSUZ, null, true],
  ["Hindistan, eskiden Türkiye'de izin vermiş", 'Asia/Kolkata', 'tr-TR', FORMSUZ, 'izin', true],
  ['Saat dilimi bilinmiyor, telefon Türkçe', undefined, 'tr-TR', FORMSUZ, 'izin', true],
  ['Google onay durumunu bilmiyor', 'Asia/Tokyo', 'ja-JP', BILINMEYEN, null, true],
  ['Türkiye', 'Europe/Istanbul', 'tr-TR', FORMSUZ, null, true],
  ['Türkiye, eski pencerede izin vermiş', 'Europe/Istanbul', 'tr-TR', FORMSUZ, 'izin', true],
  ['Avrupa, formu cevapladı', 'Europe/Berlin', 'de-DE', AVRUPA_SORULACAK, null, true],
  ['Avrupa, önceden cevaplamış', 'Europe/Paris', 'fr-FR', AVRUPA_CEVAPLI, null, true],
  ['Avrupa, form cevapsız ama istek açık', 'Europe/Berlin', 'de-DE', { ...AVRUPA_SORULACAK, isConsentFormAvailable: false, canRequestAds: true }, null, true],
  ['İnternet yok', 'America/Sao_Paulo', 'pt-BR', null, null, null],
];

try {
  await build({
    entryPoints: [join(KOK, 'src/reklam.ts')], bundle: true, format: 'esm', outfile: join(gecici, 'reklam.mjs'), logLevel: 'error',
    // Mağaza paketindeki gibi dört ayrı reklam birimi (uydurma kimlikler): reklamlar birime göre yüklenir (tasarım belgesi 1.29).
    define: { 'import.meta.env': JSON.stringify({ VITE_REKLAM: 'gercek', VITE_ADMOB_ODUL_YARDIMCI: 'deneme/1', VITE_ADMOB_ODUL_PARA: 'deneme/2', VITE_ADMOB_ODUL_CAN: 'deneme/3', VITE_ADMOB_ODUL_EK_HAMLE: 'deneme/4' }) },
    plugins: [{
      name: 'taklit',
      setup(b) {
        b.onResolve({ filter: /^@capacitor/ }, (a) => ({ path: a.path, namespace: 'taklit' }));
        b.onLoad({ filter: /.*/, namespace: 'taklit' }, (a) => ({ contents: TAKLIT[a.path] }));
      },
    }],
  });
  const paket = pathToFileURL(join(gecici, 'reklam.mjs')).href;
  const asilSaat = Intl.DateTimeFormat;
  for (const [i, [ad, dilim, dil, bilgi, onay, beklenen]] of DURUMLAR.entries()) {
    const kayit = new Map(onay ? [['dk-lite-reklam-onayi-tr', onay]] : []);
    const g = (globalThis.TAKLIT = { bilgi, formSonucu: AVRUPA_CEVAPLI, internetYok: bilgi === null, istekler: [], form: 0, gosterilen: 0, sonra: [] });
    globalThis.window = { localStorage: { getItem: (k) => kayit.get(k) ?? null, setItem: (k, v) => void kayit.set(k, v) }, setTimeout: (is) => g.sonra.push(is), clearTimeout: () => {} };
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { language: dil, languages: [dil] } });
    Intl.DateTimeFormat = () => ({ resolvedOptions: () => ({ timeZone: dilim }) });
    const m = await import(`${paket}?${i}`);
    await m.reklamBaslat();
    // Reklamlar teker teker istenir (30 Aralık 2026; tasarım belgesi 1.29): istekler durulana kadar beklenir.
    const durul = async () => { for (let n = -1, ayni = 0; ayni < 5; ayni = n === g.istekler.length ? ayni + 1 : 0) { n = g.istekler.length; await new Promise((r) => setTimeout(r, 0)); } };
    await durul();
    Intl.DateTimeFormat = asilSaat;
    const npa = g.istekler.map((o) => o.npa);
    if (beklenen !== null && new Set(g.istekler.map((o) => o.adId)).size !== 4) hatalar.push(`${ad}: dört ayrı reklam birimi istenmedi`);
    if (beklenen === null ? npa.length : npa.length !== 4 || npa.some((n) => n !== beklenen))
      hatalar.push(`${ad}: beklenen ${beklenen === null ? 'istek yok' : `npa=${beklenen} (4 istek)`}, gelen ${JSON.stringify(npa)}`);
    if (g.gosterilen) hatalar.push(`${ad}: oyuncu basmadan reklam gösterildi`);
    const an = () => new Promise((r) => setTimeout(r, 0));
    if (g.internetYok) {
      if (m.odulAlinabilir('para')) hatalar.push(`${ad}: internet yokken ödül düğmesi açık`);
      Object.assign(g, { internetYok: false, bilgi: FORMSUZ });
      for (const is of g.sonra.splice(0)) is();
      await durul();
      if (g.istekler.length !== 4 || !m.odulAlinabilir('para')) hatalar.push(`${ad}: internet gelince ödül düğmesi açılmadı`);
    } else if (i === 0) {
      let cevap = null;
      void m.odulIste('para').then((c) => (cevap = c));
      await an();
      if (cevap !== null || !m.oyununUstuKapali()) hatalar.push('ödül kazanılınca oyun reklam kapanmadan sürdü');
      g.dinleyen?.();
      await an();
      // odulIste artık üç sonuçtan birini döner: 'odul', 'kapandi' (yarıda), 'yok' (açılmadı).
      if (cevap !== 'odul' || m.oyununUstuKapali()) hatalar.push('reklam kapanınca ödül verilmedi ya da oyun beklemede kaldı');
      await durul();
      g.yaridaKapat = true;
      if ((await m.odulIste('yardimci')) === 'odul' || m.oyununUstuKapali()) hatalar.push('yarıda kapanan reklam ödül verdi ya da oyun beklemede kaldı');
    }
  }
} finally {
  rmSync(gecici, { recursive: true, force: true });
}

// Kodda başka reklam türü yok; ödüllü reklam yalnız bir yerde gösterilir.
const kod = readdirSync(join(KOK, 'src'), { recursive: true })
  .filter((d) => d.endsWith('.ts'))
  .map((d) => [d, readFileSync(join(KOK, 'src', d), 'utf8')]);
for (const [d, ic] of kod) {
  const yasak = ic.match(/\b(showBanner|resumeBanner|prepareInterstitial|showInterstitial|\w*RewardInterstitial\w*|\w*AppOpen\w*|\w*NativeAd\w*)\b/);
  if (yasak) hatalar.push(`src/${d}: izin verilmeyen reklam türü (${yasak[0]})`);
}
const gosterme = kod.reduce((n, [, ic]) => n + ic.split('showRewardVideoAd(').length - 1, 0);
if (gosterme !== 1) hatalar.push(`ödüllü reklam ${gosterme} yerde gösteriliyor; yalnız odulIste içinde olmalı`);

if (hatalar.length) {
  console.error('reklam-kurali-denetimi:\n  - ' + hatalar.join('\n  - '));
  process.exit(1);
}
console.log(`Reklam kuralı tutuyor (${DURUMLAR.length} durum): hiçbir yerde kişiselleştirme yok, kendiliğinden açılan reklam yok.`);
