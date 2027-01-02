// Android paketinin bilgisayarda denetimi (23 Aralık 2026; tasarım belgesi 1.15): oyun kendini Play paketinde sansın diye
// Android köprüsü ve AdMob taklit edilir. Gerçek telefonun ve gerçek reklamın yerine geçmez. Bakılanlar:
//   ilk açılış ve Google'ın onay formu (Türkiye'de soru yok, 24 Aralık 2026), internetsiz açılış ve ödül düğmeleri, internet gelince reklam, ödül ve yarıda
//   kapanan reklam, arka plana gidip dönme (ses, süre), geri tuşu, açılışta ilk karede dolu gelen giriş ekranı; iki telefon boyunda. Reklamdan önce soru: yardımcıda
//   pencere, öbür ödül düğmelerinde görünür "Reklam izle" yazısı (üç dilde); web'de reklam sözü yok (24 Aralık 2026).
// Çalıştırma:
//   VITE_DENETIM_KAPISI=acik npx vite build --mode magaza --outDir /tmp/dkl-telefon
//   npx vite preview --outDir /tmp/dkl-telefon --port 4174 &
//   node araclar/telefon-denetimi.cjs            (ADRES=… başka adres, CIKTI=klasör: görüntüleri kaydeder)
const { chromium } = require('playwright');
const path = require('path');
const { readFileSync } = require('fs');
const ADRES = process.env.ADRES || 'http://localhost:4174/?denetim';
const CIKTI = process.env.CIKTI;
const BOYLAR = [{ width: 360, height: 640 }, { width: 412, height: 915 }];

const bugun = new Date().toLocaleDateString('sv');
const kayit = (adet = 0) => ({
  'dk-lite-ogretici': '1',
  'dk-lite-kayit': JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }),
  'dk-lite-yardim': JSON.stringify({
    adet: { 'bant-bosalt': adet, karistir: adet, 'sabir-durdur': adet, 'fazla-bant': adet, 'ek-sutun': adet, 'ek-hamle': adet, hiz: adet },
    seri: 0, gunlukSira: 2, gunlukTarih: bugun,
  }),
});

// Sayfada, oyundan önce çalışır: Android köprüsü ve eklentilerin taklidi.
function taklit({ kayit, secenek }) {
  for (const [a, d] of Object.entries(kayit)) if (localStorage.getItem(a) === null) localStorage.setItem(a, d);
  const g = (window.TAKLIT = { internet: true, onayGecikme: 0, reklam: 'odul', form: false, takili: 0, istek: 0, npa: [], gosterim: 0, cikis: 0, dinleyen: {}, ...secenek });
  const bekle = (ms) => new Promise((r) => asilZaman(r, ms));
  const asilZaman = window.setTimeout.bind(window);
  // Bir dakikalık yeniden deneme beklemesi denetimde 1 saniye.
  window.setTimeout = (is, ms, ...x) => asilZaman(is, ms === 60000 ? 1000 : ms, ...x);
  const Asil = window.AudioContext;
  window.AudioContext = class extends Asil { constructor() { super(); window.sesBaglami = this; } };
  g.haber = (ad) => { for (const f of Object.values(g.dinleyen[ad] ?? {})) f({}); };
  const cevap = {
    AdMob: {
      requestConsentInfo: async () => {
        await bekle(g.onayGecikme);
        if (!g.internet) throw new Error('internet yok');
        // form: Avrupa'daki oyuncu; Google'ın formu cevap bekler.
        if (g.form && g.izin !== undefined) return { status: 'OBTAINED', isConsentFormAvailable: true, canRequestAds: g.izin, privacyOptionsRequirementStatus: 'REQUIRED' };
        if (g.form) return { status: 'REQUIRED', isConsentFormAvailable: true, canRequestAds: false, privacyOptionsRequirementStatus: 'REQUIRED' };
        return { status: 'NOT_REQUIRED', isConsentFormAvailable: false, canRequestAds: true, privacyOptionsRequirementStatus: 'NOT_REQUIRED' };
      },
      showConsentForm: () => new Promise((r) => {
        g.formAcik = true;
        // izin: Google'ın "reklam istenebilir" cevabı (false: reklam istenmez).
        g.formuCevapla = (izin = true) => { g.formAcik = false; g.izin = izin; r({ status: 'OBTAINED', canRequestAds: izin, privacyOptionsRequirementStatus: 'REQUIRED' }); };
      }),
      // Hakkında → Gizlilik seçenekleri: oyuncu seçimini değiştirir; sonra onay bilgisi yeniden sorulur.
      showPrivacyOptionsForm: async () => { g.gizlilikFormu = (g.gizlilikFormu ?? 0) + 1; g.izin = g.yeniIzin ?? g.izin; },
      initialize: async () => {},
      // Sırayla yükleme (30 Aralık 2026): aynı anda kaç istek yolda ve reklam ekrandayken istek geldi mi, sayılır.
      prepareRewardVideoAd: async (o) => { if (!g.internet) throw new Error('internet yok'); g.istek++; g.npa.push(o.npa);
        if (g.acik) g.gosterimdeIstek = (g.gosterimdeIstek ?? 0) + 1;
        if (g.istek <= g.takili) return new Promise((r) => (g.gecGelen ??= []).push(r)); // cevap vermeyen istek
        g.yolda = (g.yolda ?? 0) + 1;
        g.enCokYolda = Math.max(g.enCokYolda ?? 0, g.yolda);
        await bekle(30);
        g.yolda--;
        return {}; },
      // Eklentinin yaptığı gibi (RewardedAdShowCallback.java): ödül kazanılınca cevap döner, reklam sonra kapanır.
      showRewardVideoAd: async () => {
        g.gosterim++;
        // red: eklenti reklamı tablosunda bulamaz (yüklenirken kaybolmuş); reklam ekranı hiç açılmaz, haber gelmez.
        if (g.reklam === 'red') throw new Error('No Reward Video Ad can be shown. It was not prepared or maybe it failed to be prepared.');
        g.acik = true;
        asilZaman(() => (g.acik = false), g.reklam === 'yarida' ? 400 : 1900);
        // Reklam ayrı bir ekran: oyunun ekranı durur ("pause"), sonra reklam görünür (Showed). reklam: 'ustte' ayrı ekran değil.
        g.kayip = /kayip|gec|ustte/.test(g.reklam);
        if (g.reklam !== 'ustte') g.haber('pause');
        g.haber('onRewardedVideoAdShowed');
        await bekle(400);
        // Kapanma haberi hiç gelmeyen reklamlar: oyun ekranının öne dönmesini ("resume") denetim kendisi gönderir.
        if (g.kayip) {
          if (g.reklam === 'kayip-odullu') return { type: 'odul', amount: 1 };
          return new Promise((r) => (g.gecOdul = () => r({ type: 'odul', amount: 1 })));
        }
        asilZaman(() => g.haber('resume'), g.reklam === 'yarida' ? 0 : 1500);
        if (g.reklam === 'yarida') { asilZaman(() => g.haber('onRewardedVideoAdDismissed'), 0); throw new Error('yarıda kapandı'); }
        asilZaman(() => { g.kapandi = true; g.haber('onRewardedVideoAdDismissed'); }, 1500);
        g.kazanildi = true;
        return { type: 'odul', amount: 1 };
      },
    },
    App: { exitApp: async () => { g.cikis++; } },
    MuzikBilgisi: { caliyorMu: async () => ({ caliyor: !!g.baskaMuzik }) },
  };
  window.androidBridge = { postMessage() {} };
  let sira = 0;
  window.Capacitor = {
    PluginHeaders: Object.entries(cevap).map(([name, m]) => ({
      name,
      methods: [...Object.keys(m).map((n) => ({ name: n, rtype: 'promise' })), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'promise' }],
    })),
    nativePromise: (e, m, o) => (m === 'removeListener' ? (delete g.dinleyen[o.eventName]?.[o.callbackId], Promise.resolve()) : cevap[e][m](o)),
    nativeCallback: async (e, m, o, f) => { const id = String(++sira); (g.dinleyen[o.eventName] ??= {})[id] = f; return id; },
  };
  // Arka plana gitme taklidi.
  let gizli = false;
  Object.defineProperty(document, 'visibilityState', { get: () => (gizli ? 'hidden' : 'visible') });
  g.arkaPlan = (b) => { gizli = b; document.dispatchEvent(new Event('visibilitychange')); };
}

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const hatalar = [];
  // Geri tuşu sayfaya MainActivity.java'dan "telefonGeri" olayıyla gelir; paketteki hâlini açılış denemesi her açılışta dener.
  const java = readFileSync(path.join(__dirname, '../android/app/src/main/java/company/kems/dklite/MainActivity.java'), 'utf8');
  if (!/OnBackPressedCallback\(true\)/.test(java) || !java.includes("new Event('telefonGeri')")) hatalar.push('geri tuşu oyuna haber verilmiyor (MainActivity.java)');
  for (const boy of BOYLAR) {
    const boyAdi = `${boy.width}x${boy.height}`;
    const bekle = (kosul, yazi) => { if (!kosul) hatalar.push(`${boyAdi}: ${yazi}`); };
    const ac = async ({ k = kayit(), saatDilimi = 'Europe/Istanbul', dil = 'tr-TR', web = false, ...secenek } = {}) => {
      const c = await b.newContext({ viewport: boy, hasTouch: true, isMobile: true, deviceScaleFactor: 2, timezoneId: saatDilimi, locale: dil });
      // Web: köprü yok; aynı derleme kendini tarayıcıda sanır (reklam yok, ödül reklamsız).
      if (web) await c.addInitScript((k) => { for (const [a, d] of Object.entries(k)) if (localStorage.getItem(a) === null) localStorage.setItem(a, d); }, k);
      else await c.addInitScript(taklit, { kayit: k, secenek });
      const p = await c.newPage();
      p.on('pageerror', (e) => hatalar.push(`${boyAdi}: sayfa hatası: ${e.message}`));
      await p.goto(ADRES);
      await p.waitForTimeout(500);
      return p;
    };
    const cek = (p, ad) => (CIKTI ? p.screenshot({ path: path.join(CIKTI, `${ad}-${boyAdi}.png`) }) : null);
    const saat = (p) => p.evaluate(() => window.dkLite.oyunAn);
    const ses = (p) => p.evaluate(() => window.sesBaglami?.state);
    const geri = async (p) => { await p.evaluate(() => window.dispatchEvent(new Event('telefonGeri'))); await p.waitForTimeout(150); };
    const akiyor = async (p) => { const a = await saat(p); await p.waitForTimeout(400); return (await saat(p)) > a; };
    // Düğmenin ortasına dokunur ("Başla" sürekli hafifçe büyüyüp küçülür, durmasını beklemek olmaz).
    const dokun = async (p, s) => { const r = await p.locator(s).first().boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); };
    const varMi = (p, s) => p.locator(s).isVisible();
    const basla = async (p, no = 4) => { await p.evaluate((n) => window.dkLite.bolumBaslat(n), no); await p.touchscreen.tap(boy.width / 2, 20); await p.waitForTimeout(400); };

    // 1. İlk açılış, Avrupa: Google'ın formu geç gelir (yavaş internet), oyuncu bölüme başlamıştır. Form ekrandayken oyun durur.
    //   Türkiye'de soru yok; Gizlilik seçenekleri yalnız Avrupa'da. İki yerde de reklam kişiselleştirilmemiş istenir.
    {
      const p = await ac({ form: true, saatDilimi: 'Europe/Berlin', onayGecikme: 1800 });
      await basla(p);
      bekle(await akiyor(p), 'form gelmeden oyun akmıyor');
      await p.waitForFunction(() => window.TAKLIT.formAcik, null, { timeout: 4000 });
      bekle(!(await akiyor(p)), 'Google formu ekrandayken oyunun saati akıyor');
      bekle((await p.evaluate(() => window.TAKLIT.istek)) === 0, 'form cevaplanmadan reklam istendi');
      await p.evaluate(() => window.TAKLIT.formuCevapla());
      await p.waitForTimeout(200);
      bekle(await akiyor(p), 'form cevaplanınca oyun sürmedi');
      bekle((await p.evaluate(() => window.TAKLIT.npa.join())) === 'true,true,true,true', 'Avrupa: reklam kişiselleştirilmemiş istenmedi');
      await p.evaluate(() => window.dkLite.hakkindaAc());
      bekle(await varMi(p, '#hakkinda-gizlilik-secenekleri'), "Avrupa: Hakkında'da Gizlilik seçenekleri yok");
      await p.context().close();
    }
    {
      const p = await ac();
      bekle((await p.locator('.odul-ortu').count()) === 0, "Türkiye'de açılışta soru çıktı");
      bekle((await p.evaluate(() => window.TAKLIT.npa.join())) === 'true,true,true,true', 'Türkiye: reklam kişiselleştirilmemiş istenmedi');
      await p.evaluate(() => window.dkLite.hakkindaAc());
      bekle(!(await varMi(p, '#hakkinda-gizlilik-secenekleri')), "Türkiye: Hakkında'da boş Gizlilik seçenekleri var");
      await p.context().close();
    }
    // 1e. Avrupa, form "reklam istenemez" cevabıyla kapanırsa (30 Aralık 2026): reklam istenmez, ödül düğmesi yoktur, oyun takılmadan
    // oynanır. Oyuncu Gizlilik seçenekleri'nden seçimini değiştirince reklamlar yüklenir, düğme gelir.
    {
      const p = await ac({ form: true, saatDilimi: 'Europe/Berlin' });
      await basla(p);
      await p.waitForFunction(() => window.TAKLIT.formAcik, null, { timeout: 4000 });
      await p.evaluate(() => window.TAKLIT.formuCevapla(false));
      await p.waitForTimeout(1500);
      bekle((await p.evaluate(() => window.TAKLIT.istek)) === 0, 'ret: izin yokken reklam istendi');
      bekle((await p.locator('.yardim-dugme.reklamli').count()) === 0, 'ret: izin yokken ödül düğmesi var');
      bekle(await akiyor(p), 'ret: izin yokken oyun akmıyor');
      await p.evaluate(() => window.dkLite.magazaAc());
      bekle(!(await varMi(p, '#para-reklam')), "ret: izin yokken Mağaza'da reklam düğmesi var");
      await p.evaluate(() => { document.querySelector('#magaza').remove(); window.TAKLIT.yeniIzin = true; window.dkLite.hakkindaAc(); });
      await p.evaluate(() => document.querySelector('#hakkinda-gizlilik-secenekleri').click());
      await p.waitForFunction(() => window.TAKLIT.istek >= 4 && !window.TAKLIT.yolda, null, { timeout: 8000 }).catch(() => {});
      bekle((await p.evaluate(() => window.TAKLIT.gizlilikFormu)) === 1 && (await p.evaluate(() => window.TAKLIT.istek)) === 4, 'ret: seçim değişince reklamlar istenmedi');
      bekle((await p.locator('.yardim-dugme.reklamli').count()) > 0, 'ret: seçim değişince ödül düğmesi gelmedi');
      await p.context().close();
    }
    // 1b. Yeni oyuncu: Nasıl oynanır, sonra giriş.
    {
      const p = await ac({ k: { 'dk-lite-yardim': kayit()['dk-lite-yardim'] } });
      await cek(p, 'ilk-acilis');
      bekle(await varMi(p, '#nasil-tamam'), 'ilk açılışta Nasıl oynanır çıkmadı');
      await dokun(p, '#nasil-tamam');
      await p.waitForTimeout(500);
      await dokun(p, '#giris-basla');
      await p.waitForTimeout(700);
      bekle((await p.evaluate(() => window.dkLite.bolum.no)) === 0 && (await akiyor(p)), 'öğretici bölüm başlamadı');
      await p.context().close();
    }
    // 1d. Açılışta giriş ekranı belirmeden, göründüğü ilk karede dolu gelir (Kemal, 26 Aralık 2026; 1.27): saydamken arkadaki
    // bölüm görünüyordu. Kare kare burada ölçülür: emülatörde sayfaya ancak açılış bittikten sonra bağlanılıyor. Oyundan
    // dönüşteki belirme kalır.
    {
      const c = await b.newContext({ viewport: boy, hasTouch: true, isMobile: true, locale: 'tr-TR' });
      await c.addInitScript(taklit, { kayit: kayit(), secenek: {} });
      await c.addInitScript(() => {
        window.KARELER = [];
        const bak = () => {
          const g = document.querySelector('#giris');
          if (g) window.KARELER.push(g.checkVisibility() ? Number(getComputedStyle(g).opacity) : 0);
          requestAnimationFrame(bak);
        };
        requestAnimationFrame(bak);
      });
      const p = await c.newPage();
      await p.goto(ADRES);
      await p.waitForTimeout(500);
      const ilk = await p.evaluate(() => window.KARELER.slice());
      bekle(ilk.length > 5 && ilk.every((o) => o === 1), `açılışta giriş ekranı saydam başladı: ${ilk.slice(0, 6).join(' ')}`);
      await basla(p);
      await p.evaluate(() => { window.KARELER = []; window.dkLite.bolumuBeklet(); });
      await p.waitForTimeout(500);
      const donus = await p.evaluate(() => window.KARELER.slice());
      bekle(donus.some((o) => o > 0 && o < 1) && donus.at(-1) === 1, 'oyundan girişe dönüşteki belirme kayboldu');
      await c.close();
    }
    // 1c. Reklam isteği hiç cevap vermezse: süre dolunca yeniden istenir, düğme gelir. Süreden sonra gelen reklam da sayılır.
    for (const gec of [false, true]) {
      const p = await ac({ takili: gec ? 1e9 : 4 });
      await basla(p);
      const dugme = p.locator('.yardim-dugme.reklamli').first();
      bekle((await dugme.count()) === 0, 'cevap vermeyen reklam isteğinde ödül düğmesi var');
      await p.waitForTimeout(1300);
      if (gec) await p.evaluate(() => window.TAKLIT.gecGelen.slice(0, 4).forEach((r) => r({})));
      // Reklamlar teker teker istenir (30 Aralık 2026): cevap vermeyen dört isteğin süresi sırayla dolar.
      bekle(await dugme.waitFor({ timeout: 8000 }).then(() => true, () => false), gec ? 'geç gelen reklam kullanılmadı' : 'cevap vermeyen reklam isteği yeniden denenmedi');
      await p.context().close();
    }
    // 2. İnternetsiz açılış: oyun oynanır, ödül düğmesi görünmez; internet gelince görünür.
    {
      const p = await ac({ internet: false });
      await basla(p);
      bekle(await akiyor(p), 'internetsiz oyun akmıyor');
      bekle((await p.locator('.yardim-dugme.reklamli').count()) === 0, 'internet yokken yardımcıda ödül düğmesi var');
      await p.evaluate(() => window.dkLite.hamleBittiGoster());
      bekle(!(await varMi(p, '#hamle-reklam')) && (await varMi(p, '#hamle-bitir')), 'internetsiz "Hamle bitti" yanlış');
      await cek(p, 'internetsiz-hamle-bitti');
      await p.evaluate(() => { document.querySelector('#hamle-bitti').remove(); window.dkLite.duraklatildi = false; window.TAKLIT.internet = true; });
      await p.waitForTimeout(1600);
      bekle((await p.locator('.yardim-dugme.reklamli').count()) > 0, 'internet gelince ödül düğmesi görünmedi');
      await p.context().close();
    }
    // 3. Ödül: reklam kapanana kadar saat ve ses durur; sonra ödül gelir. Yarıda kapanınca ödül yok, oyun sürer.
    for (const reklam of ['odul', 'yarida']) {
      const p = await ac({ reklam });
      await basla(p);
      bekle((await ses(p)) === 'running', `${reklam}: ses açılmadı`);
      await dokun(p, '.yardim-dugme.reklamli');
      await p.waitForTimeout(600);
      if (await varMi(p, '#yardimci-reklam')) await dokun(p, '#yardimci-reklam-izle');
      if (reklam === 'odul') {
        await p.waitForFunction(() => window.TAKLIT.kazanildi);
        await p.waitForTimeout(200);
        bekle((await ses(p)) === 'suspended', 'ödül kazanıldı, reklam açıkken ses başladı');
        bekle(!(await akiyor(p)), 'ödül kazanıldı, reklam açıkken oyun aktı');
        await p.waitForFunction(() => window.TAKLIT.kapandi);
      } else await p.waitForTimeout(700);
      await p.waitForTimeout(300);
      bekle((await ses(p)) === 'running', `${reklam}: reklamdan sonra ses gelmedi`);
      bekle(await akiyor(p), `${reklam}: reklamdan sonra oyun sürmedi`);
      // Yardımcı hemen kullanılır; o an işe yaramıyorsa (ör. bant boşken "bandı boşalt") elde kalır.
      const gelen = await p.evaluate(() => {
        const elde = Object.values(JSON.parse(localStorage.getItem('dk-lite-yardim')).adet).reduce((a, c) => a + c, 0);
        return elde + [...window.dkLite.kullanilan.values()].reduce((a, c) => a + c, 0);
      });
      bekle(gelen === (reklam === 'odul' ? 1 : 0), `${reklam}: gelen yardımcı ${gelen}`);
      await p.context().close();
    }
    // 3b. Yardımcıda reklamdan önce soru: dokununca reklam açılmaz, oyun durur; Vazgeç ve geri tuşu reklamsız kapatır, oyun
    // kaldığı yerden sürer; arka plana gidip dönmek pencereyi ve duraklamayı bozmaz; hızlı ikinci dokunuş reklamı açmaz.
    {
      const p = await ac();
      await basla(p);
      const gosterim = () => p.evaluate(() => window.TAKLIT.gosterim);
      const ac2 = async () => { await dokun(p, '.yardim-dugme.reklamli'); await p.waitForTimeout(600); return varMi(p, '#yardimci-reklam'); };
      const soru = await ac2();
      bekle((await gosterim()) === 0, 'yardımcıya tek dokunuş sormadan reklam açtı');
      bekle(soru, 'yardımcıda reklam sorusu çıkmadı');
      if (soru) {
        await cek(p, 'yardimci-reklam-sorusu');
        bekle(!(await akiyor(p)), 'reklam sorusu açıkken oyun aktı');
        const an = await saat(p);
        await p.evaluate(() => window.TAKLIT.arkaPlan(true));
        await p.waitForTimeout(200);
        await p.evaluate(() => window.TAKLIT.arkaPlan(false));
        await p.waitForTimeout(300);
        bekle((await varMi(p, '#yardimci-reklam')) && !(await akiyor(p)), 'arka plandan dönünce reklam sorusu bozuldu');
        await dokun(p, '#yardimci-reklam-vazgec');
        await p.waitForTimeout(100);
        bekle((await saat(p)) - an < 400, 'Vazgeç: oyunun saati atladı');
        bekle(!(await varMi(p, '#yardimci-reklam')) && (await akiyor(p)), 'Vazgeç oyunu sürdürmedi');
        await ac2();
        await geri(p);
        bekle(!(await varMi(p, '#yardimci-reklam')) && (await akiyor(p)), 'geri tuşu soruyu Vazgeç gibi kapatmadı');
        bekle(!(await varMi(p, '#giris-basla')), 'geri tuşu soruyu geçip girişe döndü');
        // Pencere açılır açılmaz gelen dokunuş sayılmaz (parmak hâlâ oradadır).
        await p.evaluate(() => { document.querySelector('.yardim-dugme.reklamli').click(); document.querySelector('#yardimci-reklam-izle').click(); });
        await p.waitForTimeout(100);
        bekle((await gosterim()) === 0 && (await varMi(p, '#yardimci-reklam')), 'pencere açılır açılmaz gelen dokunuş reklamı açtı');
        bekle((await p.locator('#yardimci-reklam').count()) === 1, 'reklam sorusu iki kez açıldı');
        await p.waitForTimeout(500);
        await dokun(p, '#yardimci-reklam-izle');
        await p.waitForTimeout(200);
        await geri(p);
        bekle((await gosterim()) === 1 && !(await akiyor(p)), 'reklam istendikten sonra geri tuşu oyunu başlattı ya da reklam iki kez istendi');
      }
      await p.context().close();
    }
    // 3e. Reklamın kapanma haberi hiç gelmezse: oyunun ekranı öne dönünce oyun sürer, reklam açıkken sürmez.
    //   kayip-odullu: ödül kazanıldı, haber yok → ödül gelir; kayip: ödül yok, haber yok → ödül yok; gec: ödül haberi
    //   ekran döndükten sonra gelir → ödül gelir; ustte: reklam ayrı ekran değilse dönüş işareti kapandı sayılmaz.
    await Promise.all(['kayip-odullu', 'kayip', 'gec', 'ustte'].map(async (reklam) => {
      const p = await ac({ reklam });
      await basla(p);
      await dokun(p, '.yardim-dugme.reklamli');
      await p.waitForTimeout(600);
      await dokun(p, '#yardimci-reklam-izle');
      await p.waitForTimeout(700);
      const haber = (ad) => p.evaluate((a) => window.TAKLIT.haber(a), ad);
      // Ana ekrana çıkıp dönmek: telefon reklamın ekranına döner, oyuna "resume" gelmez.
      await p.evaluate(() => { window.TAKLIT.arkaPlan(true); window.TAKLIT.arkaPlan(false); });
      await p.waitForTimeout(3600);
      bekle(!(await akiyor(p)), `${reklam}: reklam açıkken oyun aktı`);
      if (reklam === 'ustte') await haber('pause');
      await haber('resume');
      await p.waitForTimeout(400);
      bekle(!(await akiyor(p)), `${reklam}: ekran döner dönmez, haber beklenmeden oyun başladı`);
      if (reklam === 'gec') { await p.evaluate(() => window.TAKLIT.gecOdul()); await haber('onRewardedVideoAdDismissed'); }
      await p.waitForTimeout(3400);
      const akti = await akiyor(p);
      bekle(akti === (reklam !== 'ustte'), reklam === 'ustte' ? 'ustte: reklam ayrı ekran değilken dönüş kapandı sayıldı' : `${reklam}: kapanma haberi gelmeyince oyun duraklı kaldı`);
      if (akti) {
        const gelen = await p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('dk-lite-yardim')).adet).reduce((a, c) => a + c, 0) + [...window.dkLite.kullanilan.values()].reduce((a, c) => a + c, 0));
        bekle(gelen === (reklam === 'kayip' ? 0 : 1), `${reklam}: gelen yardımcı ${gelen}`);
        // Oyun sürdükten sonra gelen ödül haberi bir şey değiştirmez.
        if (reklam === 'kayip') {
          await p.evaluate(() => window.TAKLIT.gecOdul());
          await p.waitForTimeout(200);
          bekle((await p.evaluate(() => JSON.parse(localStorage.getItem('dk-lite-reklam') ?? '{}').sayi?.yardimci ?? 0)) === 0, 'kayip: geç gelen haber günlük sınırdan düştü');
        }
      }
      await p.context().close();
    }));
    // 3c. Dört ödülde "Reklam izle" yazısı ekranda (üç dilde), yazı düğmeye ve ekrana sığar. Web'de reklam sözü yok.
    const canYok = { ...kayit(), 'dk-lite-can': JSON.stringify({ can: 0, sonDolum: Date.now(), sinirsizBitis: 0 }) };
    const PENCERELER = [
      ['yardimci-reklam-izle', null, "document.querySelector('.yardim-dugme.reklamli').click()"],
      ['para-reklam', null, 'window.dkLite.magazaAc()'],
      ['can-reklam', canYok, 'window.dkLite.canYokGoster()'],
      ['hamle-reklam', null, 'window.dkLite.hamleBittiGoster()'],
    ];
    for (const [dil, yazi, yok] of [['tr-TR', 'Reklam izle', 'Reklam şu an yok.'], ['en-US', 'Watch an ad', 'No ad available right now.'], ['pt-BR', 'Ver anúncio', 'Nenhum anúncio disponível agora.']]) {
      for (const [id, k, is] of PENCERELER) {
        const p = await ac({ dil, k: k ?? kayit() });
        if (id === 'yardimci-reklam-izle' || id === 'hamle-reklam') await basla(p);
        await p.evaluate(is);
        await p.waitForTimeout(700);
        const sigar = () => p.evaluate((id) => {
          const d = document.getElementById(id);
          if (!d) return null;
          // 2.0.0: Mağaza Sayfa kalıbında (.m2-sayfa-kutu), ödül düğmesi büyük düğme (.m2-buyuk); öbür üçü Kâğıt kalıbında (.m2-kagit).
          const kap = d.closest('.odul-kutu, .m2-sayfa-kutu, .m2-kagit');
          const kutu = kap.getBoundingClientRect();
          const tasan = [...kap.querySelectorAll('.dugme, .m2-buyuk, .m2-yazi-dugme, .pencere-baslik, .m2-sayfa-baslik, .m2-kagit-baslik')].some((e) => {
            const r = e.getBoundingClientRect();
            return e.scrollWidth > e.clientWidth + 1 || r.left < Math.min(kutu.left, 0) - 1 || r.right > innerWidth + 1 || ((e.classList.contains('dugme') || e.classList.contains('m2-buyuk')) && (r.left < kutu.left || r.right > kutu.right));
          });
          return { yazi: d.innerText, tasan };
        }, id);
        let o = await sigar();
        bekle(o && o.yazi.includes(yazi), `${dil} ${id}: "${yazi}" yazmıyor`);
        bekle(!o || !o.tasan, `${dil} ${id}: yazı sığmıyor`);
        await cek(p, `${id}-${dil.slice(0, 2)}`);
        // Reklam gelmezse yazan uyarı da sığar (yardımcıda pencere kapanır).
        if (o && id !== 'yardimci-reklam-izle') {
          await p.evaluate(() => (window.TAKLIT.reklam = 'yarida'));
          await dokun(p, '#' + id);
          await p.waitForTimeout(700);
          o = await sigar();
          await cek(p, `${id}-yok-${dil.slice(0, 2)}`);
          bekle(o && o.yazi.includes(yok) && !o.tasan, `${dil} ${id}: "${yok}" yazmıyor ya da sığmıyor`);
        }
        await p.context().close();
      }
    }
    // 3d. Ayarlar'daki "Web'de iPhone (Safari) titreşimi desteklemez." notu yalnız web'de; Android paketinde çıkmaz (2.0.0).
    for (const web of [false, true]) {
      const p = await ac({ web });
      await dokun(p, '#ayarlar-ac', 500);
      const yazi = await p.locator('.ayarlar').innerText();
      bekle(yazi.includes('Titreşim') && yazi.includes('Safari') === web, web ? "web'de Safari titreşim notu yok" : 'Android paketinde Safari titreşim notu görünüyor');
      await p.context().close();
    }
    // 3f. DÖRT reklam yerinin her biri (30 Aralık 2026): ödül tam bir kez (düğmeye art arda iki kez basılsa da), yarıda kapanınca
    // ve eklenti göstermeyi reddedince ödül yok, günün sayacı artmaz; reddedilince düğme "Reklam şu an yok." yazar, yerine hemen
    // yenisi istenir, oyun takılmaz. Reklamlar teker teker yüklenir, reklam ekrandayken yüklenmez.
    const ODULLER = { 'yardimci-reklam-izle': 'yardimci', 'para-reklam': 'para', 'can-reklam': 'can', 'hamle-reklam': 'ekHamle' };
    for (const reklam of ['odul', 'yarida', 'red']) await Promise.all(PENCERELER.map(async ([id, k, is]) => {
      const ad = `${id} (${reklam})`;
      const tur = ODULLER[id];
      const p = await ac({ reklam, k: k ?? kayit() });
      const bolumde = id === 'yardimci-reklam-izle' || id === 'hamle-reklam';
      if (bolumde) await basla(p);
      const durum = () => p.evaluate((tur) => {
        const L = (a) => JSON.parse(localStorage.getItem(a) ?? '{}');
        return {
          sayi: L('dk-lite-reklam').sayi?.[tur] ?? 0,
          yardimci: Object.values(L('dk-lite-yardim').adet ?? {}).reduce((a, c) => a + c, 0) + [...(window.dkLite.kullanilan?.values() ?? [])].reduce((a, c) => a + c, 0),
          para: Number([...document.querySelectorAll('.para-gosterge .para-sayi')].pop()?.textContent ?? NaN),
          can: L('dk-lite-can').can ?? -1,
          hamle: window.dkLite.ekHamleReklam ?? 0,
          gosterim: window.TAKLIT.gosterim, istek: window.TAKLIT.istek, enCokYolda: window.TAKLIT.enCokYolda, gosterimdeIstek: window.TAKLIT.gosterimdeIstek ?? 0,
        };
      }, tur);
      // Dört reklam sırayla yüklenir; hepsi gelmeden düğmeler çizilmez.
      // Beklemeler saate değil olaya bağlı: makine yoğunken de aynı sonucu verir.
      const olana = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }).catch(() => {});
      await olana(() => window.TAKLIT.istek >= 4 && !window.TAKLIT.yolda);
      await p.waitForTimeout(150);
      await p.evaluate(is);
      await olana((id) => !!document.getElementById(id), id);
      await p.waitForTimeout(900); // yardımcının soru penceresi açılırken gelen dokunuşu saymaz (YANLIS_DOKUNUS_MS)
      const once = await durum();
      bekle(once.enCokYolda === 1, `${ad}: reklamlar teker teker yüklenmedi (aynı anda ${once.enCokYolda})`);
      bekle(await varMi(p, '#' + id), `${ad}: reklam düğmesi yok`);
      // Art arda iki dokunuş: reklam bir kez istenir.
      await p.evaluate((id) => { const d = document.getElementById(id); d.click(); d.click(); }, id);
      await olana(() => window.TAKLIT.gosterim >= 1);
      const basildi = Date.now();
      // Reddedilince yenisi oyunun bir dakikalık yeniden denemesini beklemeden istenir.
      if (reklam === 'red') {
        await olana((n) => window.TAKLIT.istek > n, once.istek);
        const hemen = await durum();
        bekle(hemen.istek === once.istek + 1 && Date.now() - basildi < 15000, `${ad}: reddedilen reklamın yerine hemen yenisi istenmedi (${once.istek} → ${hemen.istek}, ${Date.now() - basildi} ms)`);
      }
      // Reklam kapanır, yerine yenisi yüklenir; sonra bir süre daha beklenir (geç gelen ikinci ödül ya da istek görülsün).
      await olana((n) => !window.TAKLIT.acik && !window.TAKLIT.yolda && window.TAKLIT.istek > n, once.istek);
      await p.waitForTimeout(reklam === 'odul' ? 2500 : 1200);
      const sonra = await durum();
      bekle(sonra.gosterim === 1, `${ad}: reklam ${sonra.gosterim} kez istendi`);
      const odul = { yardimci: sonra.yardimci - once.yardimci, para: sonra.para - once.para, can: sonra.can - once.can, ekHamle: sonra.hamle - once.hamle }[tur];
      bekle(odul === (reklam === 'odul' ? (tur === 'para' ? 25 : 1) : 0), `${ad}: ödül ${odul}`);
      bekle(sonra.sayi === (reklam === 'odul' ? 1 : 0), `${ad}: günün sayacı ${sonra.sayi}`);
      bekle(sonra.gosterim === 1, `${ad}: reklam ${sonra.gosterim} kez gösterildi`);
      bekle(sonra.gosterimdeIstek === 0, `${ad}: reklam ekrandayken yeni reklam istendi`);
      bekle(sonra.istek === once.istek + 1 && sonra.enCokYolda === 1, `${ad}: reklamdan sonra yenisi bir kez ve tek başına istenmedi (${once.istek} → ${sonra.istek})`);
      if (reklam === 'red') {
        const yazi = await p.locator('#' + id).innerText().catch(() => '');
        bekle(yazi.includes('Reklam şu an yok.'), `${ad}: reddedilince düğmede "${yazi}" yazıyor`);
        if (id === 'yardimci-reklam-izle') {
          bekle(!(await akiyor(p)), `${ad}: pencere açıkken oyun aktı`);
          await dokun(p, '#yardimci-reklam-vazgec');
          await p.waitForTimeout(200);
          bekle(!(await varMi(p, '#yardimci-reklam')), `${ad}: Vazgeç pencereyi kapatmadı`);
        }
      }
      if (id === 'yardimci-reklam-izle') bekle(await akiyor(p), `${ad}: reklamdan sonra oyun sürmedi`);
      bekle((await ses(p)) !== 'suspended' || !bolumde, `${ad}: reklamdan sonra ses gelmedi`);
      await p.context().close();
    }));
    {
      const p = await ac({ web: true, k: canYok });
      await p.evaluate(() => window.dkLite.magazaAc());
      const yazilar = [await p.locator('#para-reklam').innerText()];
      await p.evaluate(() => { document.querySelector('#magaza').remove(); window.dkLite.canYokGoster(); });
      yazilar.push(await p.locator('#can-reklam').innerText());
      bekle(yazilar.map((y) => y.trim()).join('|') === '+25 altın|+1 can', `web'de ödül yazıları değişti: ${yazilar.join('|')}`);
      await p.context().close();
    }
    {
      const p = await ac({ web: true });
      await basla(p);
      await p.evaluate(() => window.dkLite.hamleBittiGoster());
      const hamleYazi = await p.locator('#hamle-reklam').innerText();
      bekle(hamleYazi.trim() === '+5 hamle', `web'de "Hamle bitti" ödül yazısı değişti: ${hamleYazi}`);
      await p.evaluate(() => { document.querySelector('#hamle-bitti').remove(); window.dkLite.duraklatildi = false; });
      await dokun(p, '.yardim-dugme.reklamli');
      await p.waitForTimeout(200);
      bekle((await p.locator('.odul-ortu').count()) === 0 && (await akiyor(p)), "web'de yardımcı ödülü soru açtı ya da oyunu durdurdu");
      bekle((await p.locator('.yardim-dugme.reklamli').count()) === 0, "web'de yardımcı ödülü verilmedi");
      await p.context().close();
    }
    // 3d. Albüm açılırken başlık ekranın üstünden taşmaz (açılış hareketi boyunca).
    {
      const p = await ac({ web: true });
      const enUst = await p.evaluate(() => new Promise((bitti) => {
        window.dkLite.albumAc();
        const b = document.querySelector('.album-kutu .m2-sayfa-baslik');
        let en = 99;
        const son = performance.now() + 600;
        const bak = () => { en = Math.min(en, b.getBoundingClientRect().top); performance.now() < son ? requestAnimationFrame(bak) : bitti(en); };
        bak();
      }));
      bekle(enUst >= 0, `Albüm başlığı açılırken ekranın üstünden taşıyor (${enUst.toFixed(1)})`);
      await p.context().close();
    }
    // 4. Arka plan: ses durur, dönünce gelir; uzun ara oyunun saatine girmez; duraklatma bozulmaz.
    {
      const p = await ac();
      await basla(p);
      await p.evaluate(() => window.TAKLIT.arkaPlan(true));
      await p.waitForTimeout(200);
      bekle((await ses(p)) === 'suspended', 'arka planda ses durmadı');
      const once = await saat(p);
      // Arka planda kare gelmez; uzun ara, sayfa 3 saniye kilitlenerek taklit edilir.
      await p.evaluate(() => { const s = Date.now(); while (Date.now() - s < 3000); });
      bekle((await saat(p)) - once < 700, 'arka planda geçen süre oyunun saatine eklendi');
      await p.evaluate(() => window.TAKLIT.arkaPlan(false));
      await p.waitForTimeout(300);
      bekle((await ses(p)) === 'running', 'dönünce ses gelmedi');
      bekle(await akiyor(p), 'dönünce oyun sürmedi');
      await p.evaluate(() => { window.dkLite.duraklat(); window.TAKLIT.arkaPlan(true); window.TAKLIT.arkaPlan(false); });
      bekle(!(await akiyor(p)), 'arka plandan dönünce duraklatma bozuldu');
      await p.context().close();
    }
    // 5. Geri tuşu: duraklatma kapanır, bölüm bekler, girişte soru, Hayır / Evet.
    {
      const p = await ac();
      await basla(p);
      await p.evaluate(() => window.dkLite.duraklat());
      await geri(p);
      bekle(await akiyor(p), 'geri tuşu duraklatmayı kapatmadı');
      // "Baştan Başla" sorusunda geri tuşu Vazgeç gibidir: Mola'ya döner, can gitmez; ikincisi oyunu sürdürür (1.27).
      const can = () => p.evaluate(() => JSON.parse(localStorage.getItem('dk-lite-can') ?? '{"can":5}').can);
      const canOnce = await can();
      await dokun(p, '#duraklat');
      await p.waitForTimeout(400);
      await dokun(p, '#menu-bastan');
      await p.waitForTimeout(400);
      bekle(await varMi(p, '#birak-onay'), 'Baştan Başla sormadı');
      await cek(p, 'bastan-basla-sorusu');
      await geri(p);
      bekle(!(await varMi(p, '#birak-onay')) && (await varMi(p, '#menu-bastan')) && (await can()) === canOnce, "geri tuşu Baştan Başla sorusundan Mola'ya dönmedi");
      await geri(p);
      bekle(await akiyor(p), "sorudan sonra geri tuşu Mola'yı kapatmadı");
      const no = await p.evaluate(() => window.dkLite.bolum.no);
      await geri(p);
      bekle((await varMi(p, '#giris-basla')) && !(await akiyor(p)), 'geri tuşu girişe dönmedi ya da oyun durmadı');
      await geri(p);
      bekle(await varMi(p, '#cikis-onay'), 'girişte çıkış sorusu gelmedi');
      await cek(p, 'cikis-sorusu');
      await geri(p);
      bekle(!(await varMi(p, '#cikis-onay')), 'geri tuşu çıkış sorusunu kapatmadı');
      await dokun(p, '#giris-basla');
      await p.waitForTimeout(300);
      bekle((await akiyor(p)) && (await p.evaluate(() => window.dkLite.bolum.no)) === no, 'Devam Et bölümü sürdürmedi');
      await geri(p); await geri(p);
      await dokun(p, '#cikis-evet');
      await p.waitForTimeout(200);
      bekle((await p.evaluate(() => window.TAKLIT.cikis)) === 1, '"Evet" uygulamayı kapatmadı');
      await p.context().close();
    }
  }
  await b.close();
  if (hatalar.length) { console.error('telefon-denetimi:\n  - ' + hatalar.join('\n  - ')); process.exit(1); }
  console.log('Android paketi taklidi: ilk açılış, reklam ve reklamdan önce soru, internetsiz, arka plan ve geri tuşu iki boyda doğru.');
})();
