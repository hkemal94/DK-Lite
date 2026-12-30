// Reklam eklentisi yüklenmiş reklamı kaybediyor mu (30 Aralık 2026; Android 15'te "reklam ekranı açılmadı" kırmızısının araştırması).
//   node araclar/android/reklam-yarisi.mjs <çıktı klasörü>      (TUR: kaç açılış, varsayılan 120; SURE_DK: en çok kaç dakika, varsayılan 35)
// Kuşku: eklenti (@capacitor-community/admob 9.0.1, AdRewardExecutor.preparedAds) yüklenen reklamları iş parçacığı güvenli olmayan
// bir tabloda, reklam birimine göre saklıyor; Google'ın kitaplığı "yüklendi" haberini arka plan iş parçacıklarında veriyor. Mağaza
// paketinde dört AYRI birim açılışta aynı anda yüklenir: iki haber aynı ana gelirse tablonun ilk kuruluşunda biri kaybolur. Oyun o
// reklamı hazır sanar; düğmeye basılınca eklenti "No Reward Video Ad can be shown…" diye reddeder, reklam ekranı hiç açılmaz.
//
// Her turda uygulama kapatılıp açılır (tablo yalnız süreç başında boştur). Sayfaya yalnız bir kulak eklenir: eklentinin cevapları
// (yüklendi, gösterilemedi; kod ve ileti) sayılır, oyunun davranışı değişmez. Dört birim de "yüklendi" dedikten sonra dördü için
// gösterim istenir: tabloda olan ya açılır ya "An ad is already showing" cevabını alır; tabloda OLMAYAN "No Reward Video Ad…" alır.
// Ardından uygulama kapatılır; reklamın içeriğine hiç dokunulmaz.
//
// Gerçek reklam riski: günlükte "configured as a test device" görülmeden gösterim istenmez (Google emülatörü test cihazı sayar).
// Reklam birimlerinin kimliği .env.magaza'dan okunur, hiçbir yere yazılmaz; çıktıda yalnız ödülün adı geçer.
// Çıkış kodu: 1 kayıp görüldüyse (hata üretildi), 0 hiç görülmediyse, 2 deney yapılamadıysa.
import { appendFileSync, readFileSync } from 'node:fs';
import AYAR from './deneme-ayari.mjs';
import { adb, bekle, denemeKur, emulatorDursun, kabuk, pencereleriGizle, yabanciPencereleriKapat, yoneticiOl } from './ortak.mjs';

const TUR = Number(process.env.TUR) || 120;
const SURE_MS = (Number(process.env.SURE_DK) || 35) * 60000;
const d = denemeKur(AYAR, process.argv[2] ?? 'cikti');

const env = Object.fromEntries(
  readFileSync(new URL('../../.env.magaza', import.meta.url), 'utf8').split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#') && s.includes('=')).map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)]),
);
const BIRIMLER = { yardimci: env.VITE_ADMOB_ODUL_YARDIMCI, para: env.VITE_ADMOB_ODUL_PARA, can: env.VITE_ADMOB_ODUL_CAN, ekHamle: env.VITE_ADMOB_ODUL_EK_HAMLE };
if (Object.values(BIRIMLER).some((b) => !/^ca-app-pub-\d+\/\d+$/.test(b ?? '')) || new Set(Object.values(BIRIMLER)).size !== 4) {
  console.log('::error::.env.magaza: dört ayrı reklam birimi okunamadı');
  process.exit(2);
}
const gizle = (y) => String(y ?? '').replace(/ca-app-pub-[\d/~]+/g, '[kimlik]');

// Eklentinin cevaplarını sayan kulak. Cevaplar sayfaya iki yoldan gelebilir (androidBridge.onmessage, Capacitor.fromNative).
const KULAK = `(() => {
  if (window.__yaris) return 'kurulu';
  const y = (window.__yaris = { yuklenen: [], hata: [], goster: [], gorulen: {} });
  const kaydet = (r) => {
    if (!r || r.pluginId !== 'AdMob' || y.gorulen[r.callbackId + r.methodName]) return;
    if (r.methodName !== 'prepareRewardVideoAd' && r.methodName !== 'showRewardVideoAd') return;
    y.gorulen[r.callbackId + r.methodName] = 1;
    const h = r.error || {};
    if (r.methodName === 'prepareRewardVideoAd' && r.success) y.yuklenen.push({ birim: r.data && r.data.adUnitId, ms: Math.round(performance.now()) });
    else if (r.methodName === 'prepareRewardVideoAd') y.hata.push({ kod: h.code, ileti: h.message });
    else y.goster.push({ tamam: !!r.success, kod: h.code, ileti: h.message });
  };
  let yol = '';
  const b = window.androidBridge;
  if (b && typeof b.onmessage === 'function') {
    const eski = b.onmessage;
    b.onmessage = function (e) { try { kaydet(JSON.parse(e.data)); } catch (x) {} return eski.apply(this, arguments); };
    yol += 'androidBridge';
  }
  const c = window.Capacitor;
  if (c && typeof c.fromNative === 'function') {
    const eski = c.fromNative;
    c.fromNative = function (r) { try { kaydet(r); } catch (x) {} return eski.apply(this, arguments); };
    yol += '+fromNative';
  }
  return yol || 'yok';
})()`;
// Dört birim de yüklendi mi; geliş anları (ms, sayfanın saati). Kimlik dönmez, yalnız ödülün adı.
const YUKLENEN = `(() => { const b = ${JSON.stringify(BIRIMLER)}, y = window.__yaris, s = {};
  for (const [tur, id] of Object.entries(b)) { const k = y.yuklenen.find((x) => x.birim === id); if (k) s[tur] = k.ms; }
  return { anlar: s, hata: y.hata.length }; })()`;
// Dördü için gösterim ister; 3 saniyede cevabı gelmeyen ekrana çıkmıştır (cevap ancak ödülde ya da kapanınca döner).
const YOKLA = `(async () => { const b = ${JSON.stringify(BIRIMLER)}, A = window.Capacitor.Plugins.AdMob, s = {};
  for (const [tur, adId] of Object.entries(b)) { s[tur] = { durum: 'acildi' };
    A.showRewardVideoAd({ adId }).then(() => (s[tur] = { durum: 'odul' }), (e) => (s[tur] = { durum: 'red', kod: e && e.code, ileti: e && e.message })); }
  await new Promise((r) => setTimeout(r, 3000));
  return s; })()`;

const reklamEkrani = () => /AdActivity/.test(kabuk('dumpsys activity activities | grep -E "topResumedActivity|mResumedActivity|ResumedActivity:"'));
const sayim = { tam: 0, kayip: 0, sayilmadi: 0, baska: 0 };
const kayiplar = [];
const araliklar = [];

pencereleriGizle();
await emulatorDursun();
await yoneticiOl();
await yabanciPencereleriKapat(AYAR.uygulama);
kabuk('settings put secure immersive_mode_confirmations confirmed');
console.log(kabuk(`dumpsys package ${AYAR.uygulama}`).match(/version(Name|Code)=\S+/g)?.join(' '));

const basla = Date.now();
let tur = 0;
for (tur = 1; tur <= TUR && Date.now() - basla < SURE_MS; tur++) {
  d.adimAdi(`tur-${tur}`);
  kabuk(`am force-stop ${AYAR.uygulama}`);
  await bekle(1);
  kabuk('logcat -b all -c');
  kabuk(`am start -n ${AYAR.uygulama}/${AYAR.etkinlik}`);
  for (let i = 0; i < 50 && !d.surec(); i++) await bekle(0.1);
  let s;
  try {
    s = await d.sayfa();
    let yol = 'yok';
    for (let i = 0; i < 30 && yol === 'yok'; i++) {
      yol = await s.oku(KULAK);
      if (yol === 'yok') await bekle(0.1); // sayfa daha yeni açılıyor: köprü henüz yok
    }
    if (yol === 'yok') throw new Error('kulak kurulamadı');
    let y = { anlar: {}, hata: 0 };
    for (let i = 0; i < 90 && Object.keys(y.anlar).length < 4; i++) {
      await bekle(0.5);
      y = await s.oku(YUKLENEN);
    }
    const anlar = Object.values(y.anlar).sort((a, b) => a - b);
    if (anlar.length < 4) {
      // Kulak geç kuruldu ya da Google bu açılışta dört reklamı vermedi: kayıp sayılmaz, deney de sayılmaz.
      sayim.sayilmadi++;
      console.log(`tur ${tur}: sayılmadı (45 sn'de ${anlar.length}/4 "yüklendi" görüldü, ${y.hata} yükleme hatası)`);
      continue;
    }
    if (!/configured as a test device/.test(adb('logcat', '-b', 'main', '-d'))) {
      console.log('::error::emülatörün test cihazı olduğu günlükte yok; gerçek reklam riski, gösterim istenmedi');
      process.exit(2);
    }
    const fark = anlar.slice(1).map((a, i) => a - anlar[i]);
    araliklar.push(Math.min(...fark));
    const sonuc = await s.oku(YOKLA);
    const acildi = reklamEkrani();
    const ozet = Object.entries(sonuc).map(([t, r]) => `${t}: ${r.durum}${r.durum === 'red' ? ` (kod ${r.kod ?? 'yok'}, "${gizle(r.ileti)}")` : ''}`).join(' · ');
    const kayip = Object.entries(sonuc).filter(([, r]) => r.durum === 'red' && /^No Reward Video Ad/.test(r.ileti ?? '')).map(([t]) => t);
    const beklenen = Object.values(sonuc).every((r) => r.durum === 'acildi' || (r.durum === 'red' && /already showing/.test(r.ileti ?? '')));
    if (kayip.length) {
      sayim.kayip++;
      kayiplar.push({ tur, kayip, anlar: y.anlar, sonuc });
      d.goruntu(`tur-${tur}-kayip`);
      d.yaz(`tur-${tur}-kayip.log`, gizle(adb('logcat', '-b', 'main,system,crash', '-d')));
      console.log(`::warning::tur ${tur}: KAYIP ${kayip.join(', ')} · yüklenme aralıkları ${fark.join('/')} ms · ${ozet}`);
    } else if (beklenen && acildi) sayim.tam++;
    else {
      sayim.baska++;
      console.log(`tur ${tur}: beklenmeyen sonuç (reklam ekranı ${acildi ? 'açık' : 'açılmadı'}) · ${ozet}`);
    }
    if (tur % 10 === 0) console.log(`tur ${tur}: ${JSON.stringify(sayim)} · ${Math.round((Date.now() - basla) / 60000)} dk`);
  } catch (e) {
    sayim.sayilmadi++;
    console.log(`tur ${tur}: sayılmadı (${gizle(e.message)})`);
  } finally {
    s?.kapat();
  }
}
kabuk(`am force-stop ${AYAR.uygulama}`);

araliklar.sort((a, b) => a - b);
const orta = araliklar[araliklar.length >> 1];
const satir = `| ${process.env.DENEME_ADI ?? 'Emülatör'} | ${tur - 1} | ${sayim.tam} | ${sayim.kayip} | ${sayim.baska} | ${sayim.sayilmadi} | ${araliklar[0] ?? '–'} / ${orta ?? '–'} ms |`;
console.log(satir);
d.yaz('yaris-ozeti.json', JSON.stringify({ sayim, kayiplar: kayiplar.map((k) => ({ ...k, sonuc: JSON.parse(gizle(JSON.stringify(k.sonuc))) })), araliklar }, null, 1));
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `| Parça | Açılış | Dördü de duruyor | KAYIP | Başka | Sayılmadı | İki "yüklendi" arası en az / ortanca |\n|---|---|---|---|---|---|---|\n${satir}\n\n${kayiplar.map((k) => `- tur ${k.tur}: kaybolan ${k.kayip.join(', ')}; ileti "${gizle(k.sonuc[k.kayip[0]].ileti)}"`).join('\n')}\n`);
if (!sayim.tam && !sayim.kayip) {
  console.log('::error::hiçbir açılış sayılamadı; deney yapılamadı');
  process.exit(2);
}
process.exit(sayim.kayip ? 1 : 0);
