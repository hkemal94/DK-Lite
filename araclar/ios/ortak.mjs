// iPhone simülatörü denemelerinin ortak parçaları (25 Aralık 2026; docs/ios.md). Oyuna özel bir şey yok; başka oyun deposuna
// olduğu gibi kopyalanır (oyunun ayarı: deneme-ayari.mjs). Android'dekiyle (araclar/android/ortak.mjs) aynı işleri verir.
// İki kapı: 9333 oyunun sayfasını okur (DenemeKapisi.swift, yalnız simülatörde), 9334 parmaktır (Deneme/Surucu.swift, XCUITest).
import { execFileSync, spawn } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { bekle, sayfaAraclari } from '../android/ortak.mjs';

export { bekle };
export const calistir = (k, a, sn = 120) => execFileSync(k, a, { maxBuffer: 1 << 28, timeout: sn * 1000, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const simctl = (...a) => calistir('xcrun', ['simctl', ...a]);

async function iste(kapi, yol, govde, sn = 15) {
  const c = await fetch(`http://127.0.0.1:${kapi}${yol}`, { method: govde === undefined ? 'GET' : 'POST', body: govde, headers: { connection: 'close' }, signal: AbortSignal.timeout(sn * 1000) });
  return c.json();
}
export const parmak = async (yol) => {
  const c = await iste(9334, yol, undefined, 90);
  if (c.hata) throw new Error(`parmak ${yol}: ${c.hata}`);
  return c;
};

// Parmağı başlatır: Apple'ın deneme aracı, "/son" gelene kadar açık kalır.
export async function parmagiBaslat(xctestrun, cihaz, cikti) {
  const g = openSync(join(cikti, 'parmak.log'), 'w');
  const p = spawn('xcodebuild', ['test-without-building', '-xctestrun', xctestrun, '-destination', `id=${cihaz}`, '-only-testing:Deneme/Surucu/testSur', '-resultBundlePath', join(cikti, 'parmak.xcresult')], { stdio: ['ignore', g, g] });
  let kapandi = false;
  p.on('exit', () => (kapandi = true));
  for (let i = 0; i < 150; i++) {
    if (kapandi) break;
    if (await iste(9334, '/hazir').then((c) => c.tamam, () => false)) return p;
    await bekle(2);
  }
  throw new Error('simülatörün parmağı (XCUITest) açılmadı; parmak.log');
}

// Çökme kayıtları: simülatördeki uygulamanınki de Mac'in kendi klasörüne düşer. Oyunun süreci ve tarayıcısı (WebKit) sayılır.
const COKME = join(homedir(), 'Library/Logs/DiagnosticReports');
function cokmeKayitlari(sonra, uygulama) {
  if (!existsSync(COKME)) return [];
  return readdirSync(COKME)
    .filter((d) => d.endsWith('.ips') && statSync(join(COKME, d)).mtimeMs > sonra)
    .filter((d) => d.startsWith('com.apple.WebKit') || readFileSync(join(COKME, d), 'utf8').includes(uygulama));
}

// Reklamın ekran ağacında, sağ üst köşedeki adsız ve küçük (16–60 piksel) kare. Köşede yazısı olan bir şey varsa o sayılmaz.
export function adsizKapatma(agac) {
  const en = Number(/Window \(Main\).*?\{([\d.]+), [\d.]+\}\}/.exec(agac)?.[1]);
  const reklam = agac.slice(Math.max(0, agac.indexOf("label: 'Close Advertisement'")));
  for (const satir of reklam.split('\n')) {
    const k = /^\s*(?:Other|Button|Image), 0x\w+, \{\{([-\d.]+), ([-\d.]+)\}, \{([\d.]+), ([\d.]+)\}\}(.*)$/.exec(satir);
    if (!k || /label|value/.test(k[5])) continue;
    const [x, y, w, h] = k.slice(1, 5).map(Number);
    if (w >= 16 && w <= 60 && Math.abs(w - h) < 4 && x + w > en - 30 && x + w <= en && y >= 0 && y + h <= 130) return { x: x + w / 2, y: y + h / 2 };
  }
  return null;
}

// Sayfanın gördüğü dokunuş olayları ve saatleri; yalnız yazılır, hiçbir şeyi değiştirmez.
const OLAY_DEFTERI = `(() => { if (window.denemeOlay) return true; const o = (window.denemeOlay = []);
  for (const t of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointerdown', 'pointerup', 'pointercancel', 'mousemove', 'mousedown', 'mouseup', 'click', 'contextmenu'])
    addEventListener(t, (e) => o.push(t + ' ' + Math.round(e.timeStamp) + '/' + Math.round(performance.now()) + ' ' + (e.target.id || e.target.className || e.target.tagName) + (e.defaultPrevented ? ' engelli' : '')), { capture: true, passive: true });
  return true; })()`;

export function denemeKur({ uygulama }, cihaz, cikti) {
  mkdirSync(cikti, { recursive: true });
  const hatalar = [];
  let adim = 'hazirlik';
  let pid = 0;
  let acildi = Date.now();
  const gorulen = new Set();
  const yaz = (ad, veri) => writeFileSync(join(cikti, ad), veri);
  const sorun = (m) => {
    hatalar.push(`${adim}: ${m}`);
    console.log(`::error::${adim}: ${m}`);
  };
  const goruntu = (ad) => simctl('io', cihaz, 'screenshot', join(cikti, `${ad}.png`));
  const surec = () => {
    try {
      process.kill(pid, 0);
      return pid;
    } catch {
      return 0;
    }
  };

  // Oyun çöktü mü: süreci öldü mü, sayfasını çizen tarayıcı süreci ölüp sayfa baştan mı yüklendi. Çökme kaydına (.ips)
  // güvenilmez: GitHub'ın Mac'i her çökmede yazmıyor (25 Aralık 2026); varsa ayrıca saklanır.
  const cokmeBak = async () => {
    if (!surec()) return 'uygulama çöktü (süreci yok)';
    if (!(await ayniSayfaMi().catch(() => false))) return 'oyunun sayfası çöktü ya da kendiliğinden yeniden yüklendi';
    return '';
  };

  // Uygulamanın günlüğü ve çökme kaydı.
  const gunlukBak = () => {
    const sn = Math.ceil((Date.now() - acildi) / 1000) + 5;
    let g = '';
    try {
      g = simctl('spawn', cihaz, 'log', 'show', '--last', `${sn}s`, '--style', 'compact', '--predicate', 'processImagePath ENDSWITH "/App.app/App"');
    } catch (e) {
      console.log(`günlük okunamadı: ${e.message.split('\n')[0]}`);
    }
    yaz(`${adim}.log`, g);
    for (const d of cokmeKayitlari(acildi, uygulama)) {
      if (gorulen.has(d)) continue;
      gorulen.add(d);
      copyFileSync(join(COKME, d), join(cikti, d));
      sorun(`çökme kaydı: ${d}`);
    }
    return g;
  };

  // Uygulamayı kapatıp soğuk açar. `ek`: açılış ayarı (ör. telefonun dili). Dönen: süreç numarası.
  const ac = async (ad, sn, ek = []) => {
    adim = ad;
    console.log(`== ${ad}`);
    try {
      simctl('terminate', cihaz, uygulama);
    } catch {
      // zaten kapalı
    }
    await bekle(2);
    acildi = Date.now();
    pid = Number(/: (\d+)/.exec(simctl('launch', cihaz, uygulama, ...ek))?.[1]);
    let hazir = false;
    for (let i = 0; i < 60 && !(hazir = await iste(9333, '/', `!!document.querySelector('#kok')?.firstElementChild`, 5).then((c) => c.json === '[true]', () => false)); i++) await bekle(0.5);
    if (hazir) console.log(`ekran ${((Date.now() - acildi) / 1000).toFixed(1)} saniyede geldi`);
    else sorun('30 saniyede ekran gelmedi');
    if (hazir) await iste(9333, '/', `(window.denemeIzi = 1)`);
    await bekle(sn);
    if (!surec()) sorun('uygulama yaşamıyor');
    return pid;
  };

  const oku = async (kod) => {
    const c = await iste(9333, '/', kod);
    if (c.hata) throw new Error(`sayfa hatası: ${c.hata}`);
    return JSON.parse(c.json)[0];
  };
  const sayfa = async () => {
    await oku(OLAY_DEFTERI);
    const a = sayfaAraclari(oku, ({ x, y }) => parmak(`/dokun?x=${x}&y=${y}`));
    // Dokunuş sonuç vermezse sayfanın gördüğü olaylar yazılır: tarayıcı mı tıklama üretmedi, oyun mu cevap vermedi.
    const dokunOlana = async (secici, kosul, sn) => {
      await oku('(denemeOlay.length = 0)');
      const oldu = await a.dokunOlana(secici, kosul, sn);
      if (!oldu) console.log(`sayfanın gördüğü olaylar: ${(await oku('denemeOlay')).join(' · ') || 'yok'}`);
      return oldu;
    };
    return { oku, ...a, dokunOlana, kapat: () => {} };
  };
  // Sayfa kendiliğinden yeniden yüklendiyse (tarayıcısı çöktüyse) açılışta konan iz gider.
  const ayniSayfaMi = () => oku('window.denemeIzi === 1');

  // Reklam akışının (araclar/android/reklam-akisi.mjs) telefona özel işleri.
  const ustEkran = async () => (await iste(9333, '/', 'ust-ekran')).deger ?? '';
  const reklamEkrani = async () => /^(GAD|GMA)/.test(await ustEkran());
  const ekranAgaci = async () => (await parmak('/agac')).agac;
  const anaEkran = () => parmak('/ana');
  const testCihaziMi = () => true; // Google: "iOS simulators are automatically configured as test devices"; kimlik de deneme kimliği
  // Yalnız kapatma düğmesine basılır, o da ancak "Test" yazısı okunduysa. Bazı deneme reklamlarında düğmenin adı yoktur; o
  // zaman sağ üst köşedeki adsız, küçük kareye basılır (çarpı ya da "sonraki reklam" oku).
  const reklamiKapat = async (agac, testReklami) => {
    if (!testReklami) return console.log('"Test" yazısı okunmadı; reklama dokunulmadı');
    if ((await parmak('/dugme?ad=Close')).var) return console.log('kapatma düğmesi: Close');
    const kose = adsizKapatma(agac);
    if (!kose) return console.log('reklamın kapatma düğmesi bulunamadı');
    console.log(`kapatma düğmesi: köşedeki adsız düğme (${kose.x}, ${kose.y})`);
    await parmak(`/dokun?x=${kose.x}&y=${kose.y}`);
  };
  return { hatalar, sorun, goruntu, gunlukBak, ac, sayfa, ayniSayfaMi, cokmeBak, ekranAgaci, surec, yaz, ustEkran, reklamEkrani, anaEkran, testCihaziMi, reklamiKapat, adimAdi: (a) => (adim = a) };
}

// İnternetsiz: simülatörün uçak modu yok, Mac'in internetini kullanır. Mac'in güvenlik duvarı bütün yeni bağlantıları reddeder;
// bilgisayarın kendi içi (deneme kapıları) açık kalır. Bağlantı gerçekten kesildi mi diye bakılır.
export async function internet(acik) {
  if (acik) calistir('sudo', ['pfctl', '-d']);
  else {
    writeFileSync('/tmp/internetsiz.conf', 'set skip on lo0\nblock return out quick all\n');
    // Kurallar önce yüklenir, sonra açık bağlantılar düşürülür.
    for (const a of [['-f', '/tmp/internetsiz.conf'], ['-E'], ['-F', 'states']]) {
      try {
        calistir('sudo', ['pfctl', ...a]);
      } catch (e) {
        if (!/already enabled/.test(e.stderr)) throw e;
      }
    }
  }
  await bekle(2);
  const ulasildi = await fetch('https://www.google.com/generate_204', { signal: AbortSignal.timeout(10000) }).then(() => true, () => false);
  if (ulasildi !== acik) throw new Error(`internet ${acik ? 'geri gelmedi' : 'kesilmedi'}; deneme yapılamadı`);
  console.log(acik ? 'internet açık' : 'internet kapalı (denendi: google.com cevap vermiyor)');
}
