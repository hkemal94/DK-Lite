// Üretilen Android paketinin (.aab) içine bakar (24 Aralık 2026; tasarım belgesi 1.21). Küçültme (R8), adıyla bulunup
// parametresiz kurucusuyla kurulan bir sınıfı ya da kurucusunu silerse uygulama telefonda çöker; derleme bunu söylemez.
// 1.0.1 ve 1.0.2 böyle çıktı (WorkDatabase_Impl). Biri eksikse hata verir, paket yüklenmez.
//   node araclar/android/aab-denetimi.mjs [paket.aab] [--ayrinti]
// Bakılanlar: manifestteki bütün ekran, hizmet, alıcı, sağlayıcı ve androidx.startup sınıfları; Capacitor eklentileri;
// Room veritabanları (…_Impl) ve WorkManager'ın adıyla kurduğu sınıflar.
// AdMob kimlikleri (30 Aralık 2026): PAKETİN İÇİNDEN okunur. Manifestte tek uygulama kimliği, oyunun içinde dört ayrı reklam
// birimi olmalı; hepsi gerçek, hepsi aynı yayıncıdan, .env.magaza'dakilerle aynı; Google'ın test kimliği hiç olmamalı. Kimliklerin
// kendisi yazılmaz, yalnız sayıları. (Kütüphanelerin kodunda, dex'te, Google'ın örnek kimlikleri durur; oraya bakılmaz.)
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import AYAR from './deneme-ayari.mjs';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '../..');
const AAB = process.argv[2] ?? join(KOK, 'android/app/build/outputs/bundle/release/app-release.aab');
if (!existsSync(AAB)) {
  console.error(`aab-denetimi: paket yok: ${AAB}`);
  process.exit(1);
}
const unzip = (...a) => execFileSync('unzip', a, { maxBuffer: 1 << 28 });
const icerik = unzip('-Z1', AAB).toString().split('\n');
const oku = (yol) => unzip('-p', AAB, yol);

// Dex dosyasından: sınıf adı → parametresiz kurucusu var mı (biçim: source.android.com/docs/core/runtime/dex-format).
function dexSiniflari(d) {
  const u4 = (o) => d.readUInt32LE(o);
  const u2 = (o) => d.readUInt16LE(o);
  let yer = 0;
  const uleb = () => {
    let s = 0;
    for (let k = 0; ; k += 7) {
      const b = d[yer++];
      s |= (b & 0x7f) << k;
      if (b < 0x80) return s >>> 0;
    }
  };
  const dizi = (i) => {
    yer = u4(u4(60) + i * 4);
    uleb();
    return d.toString('utf8', yer, d.indexOf(0, yer));
  };
  const tip = (i) => dizi(u4(u4(68) + i * 4));
  const sonuc = new Map();
  for (let i = 0; i < u4(96); i++) {
    const c = u4(100) + i * 32;
    let kurucu = false;
    const veri = u4(c + 24);
    if (veri) {
      yer = veri;
      const [sabit, ornek, dogrudan] = [uleb(), uleb(), uleb(), uleb()];
      for (let k = 0; k < (sabit + ornek) * 2; k++) uleb();
      for (let k = 0, no = 0; k < dogrudan; k++) {
        no += uleb();
        uleb();
        uleb();
        const donus = yer;
        const m = u4(92) + no * 8;
        const parametreler = u4(u4(76) + u2(m + 2) * 12 + 8);
        if (!parametreler && dizi(u4(m + 4)) === '<init>') kurucu = true;
        yer = donus;
      }
    }
    sonuc.set(tip(u4(c)).slice(1, -1).replaceAll('/', '.'), kurucu);
  }
  return sonuc;
}
const siniflar = new Map(icerik.filter((y) => /^base\/dex\/.*\.dex$/.test(y)).flatMap((y) => [...dexSiniflari(oku(y))]));

const gereken = new Map(); // sınıf → neden
const manifest = oku('base/manifest/AndroidManifest.xml').toString('latin1');
// Manifestin sınıf adı taşıyan alanları: bileşenler ve startup kayıtları. Paketin kendi sınıfı olmayanlar (izin, eylem) elenir.
for (const [ad] of manifest.matchAll(/(?:androidx|com|company)\.[\w.$]*\.[A-Z][\w$]*/g))
  if (/(Activity|Service|Receiver|Provider|Initializer|Proxy)$/.test(ad) && !/CustomTabsService$/.test(ad)) gereken.set(ad, 'manifest');
for (const e of JSON.parse(oku('base/assets/capacitor.plugins.json').toString())) gereken.set(e.classpath, 'Capacitor eklentisi');
for (const ad of AYAR.siniflar) gereken.set(ad, 'uygulamanın kendi sınıfı');
// WorkManager yalnız onu getiren kütüphane (ör. AdMob) varsa pakettedir.
if (/androidx\.work\.WorkManagerInitializer/.test(manifest)) {
  gereken.set('androidx.work.impl.WorkDatabase_Impl', 'Room veritabanı');
  for (const ad of ['OverwritingInputMerger', 'ArrayCreatingInputMerger']) gereken.set(`androidx.work.${ad}`, 'WorkManager');
}
for (const ad of siniflar.keys()) if (/Database_Impl$/.test(ad)) gereken.set(ad, 'Room veritabanı');

const sorunlar = [...gereken]
  .filter(([ad]) => !siniflar.get(ad))
  .map(([ad, neden]) => `${ad} (${neden}): ${siniflar.has(ad) ? 'parametresiz kurucusu silinmiş' : 'pakette yok'}`);
if (gereken.size < 5) sorunlar.push(`yalnız ${gereken.size} sınıf bulundu; denetim boşa çalışıyor`);

const TEST_YAYINCI = '3940256099942544'; // Google'ın test yayıncısı (test uygulama ve birim kimlikleri)
const kimlikler = (yazi) => [...new Set(yazi.match(/ca-app-pub-\d{16}[/~]\d{10}/g) ?? [])];
const yayinci = (k) => k.slice('ca-app-pub-'.length, 'ca-app-pub-'.length + 16);
const varliklar = icerik.filter((y) => /^base\/assets\/.*\.(js|html|css|json|xml|txt)$/.test(y)).map((y) => oku(y).toString('latin1')).join('\n');
const uygulamaKimlikleri = kimlikler(manifest);
const birimler = kimlikler(varliklar);
const hepsi = [...uygulamaKimlikleri, ...birimler];
const testSayisi = hepsi.filter((k) => yayinci(k) === TEST_YAYINCI).length + (manifest.includes(TEST_YAYINCI) || varliklar.includes(TEST_YAYINCI) ? 1 : 0);
if (uygulamaKimlikleri.length !== 1 || !uygulamaKimlikleri[0].includes('~')) sorunlar.push(`manifestte ${uygulamaKimlikleri.length} AdMob uygulama kimliği var (tek olmalı)`);
if (birimler.length !== AYAR.reklamBirimi || birimler.some((k) => !k.includes('/'))) sorunlar.push(`oyunun içinde ${birimler.length} reklam birimi var (${AYAR.reklamBirimi} ayrı birim olmalı)`);
if (testSayisi) sorunlar.push("pakette Google'ın test reklam kimliği var");
if (new Set(hepsi.map(yayinci)).size > 1) sorunlar.push('uygulama kimliği ve reklam birimleri aynı AdMob hesabından değil');
// .env.magaza ile aynı mı (dosyadaki dört birim; uygulama kimliği android/app/build.gradle'da).
const env = readFileSync(join(KOK, '.env.magaza'), 'utf8');
const beklenen = kimlikler(env);
if (beklenen.length !== AYAR.reklamBirimi || beklenen.some((k) => !birimler.includes(k))) sorunlar.push('paketteki reklam birimleri .env.magaza ile aynı değil');
const gradle = kimlikler(readFileSync(join(KOK, 'android/app/build.gradle'), 'utf8')).filter((k) => yayinci(k) !== TEST_YAYINCI);
if (gradle.length !== 1 || gradle[0] !== uygulamaKimlikleri[0]) sorunlar.push("manifestteki uygulama kimliği android/app/build.gradle'daki mağaza kimliği değil");
if (sorunlar.length) {
  console.error(`aab-denetimi: uygulama açılışta ya da kullanırken çöker, paketi YÜKLEME:\n  ${sorunlar.join('\n  ')}`);
  process.exit(1);
}
console.log(`Pakette adıyla kurulan ${gereken.size} sınıfın hepsi ve kurucuları yerinde`);
console.log(`AdMob kimlikleri (paketin içinden): ${uygulamaKimlikleri.length} uygulama kimliği ve ${birimler.length} ayrı reklam birimi, hepsi gerçek ve aynı yayıncıdan; test kimliği ${testSayisi}`);
if (process.argv.includes('--ayrinti')) console.log([...gereken.keys()].join('\n'));
