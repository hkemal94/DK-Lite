// "Telefonu dik tut" ekranının denetimi (tasarım belgesi 1.04): telefon yan çevrilince ekran çıkar, oyunun saati, sabır,
// bant ve ses durur; dik tutulunca oyun kaldığı yerden sürer. Tablette ve bilgisayarda ekran çıkmaz.
// Çalıştırma (oyun derlenmiş ve önizleme açık): node araclar/dik-tut-denetimi.cjs   (CIKTI=klasör: görüntüleri kaydeder)
const { chromium } = require('playwright');
const path = require('path');
const ADRES = process.env.ADRES || 'http://localhost:4173/?denetim';
const CIKTI = process.env.CIKTI;
const KAYIT = {
  'dk-lite-ogretici': '1',
  'dk-lite-kayit': JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }),
  'dk-lite-yardim': JSON.stringify({ adet: {}, seri: 0, gunlukSira: 2, gunlukTarih: new Date().toLocaleDateString('sv') }),
};
const DIK = { width: 390, height: 844 };
const YAN = { width: 844, height: 390 };
const hatalar = [];
const bekle = (kosul, yazi) => { if (!kosul) hatalar.push(yazi); };

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ac = async (viewport, telefon, dil = 'tr') => {
    const c = await b.newContext({ viewport, hasTouch: telefon, isMobile: telefon });
    await c.addInitScript((k) => {
      for (const [a, d] of Object.entries(k)) if (localStorage.getItem(a) === null) localStorage.setItem(a, d);
      const Asil = window.AudioContext; // sesin durduğu görülsün diye bağlam dışarıdan okunur
      window.AudioContext = class extends Asil { constructor() { super(); window.sesBaglami = this; } };
    }, { ...KAYIT, 'dk-lite-dil': dil });
    const p = await c.newPage();
    p.on('pageerror', (e) => hatalar.push('sayfa hatası: ' + e.message));
    await p.goto(ADRES);
    await p.waitForTimeout(500);
    return p;
  };
  const cek = (p, ad) => (CIKTI ? p.screenshot({ path: path.join(CIKTI, ad + '.png') }) : null);
  const varMi = (p) => p.locator('#dik-tut').isVisible();
  const durum = (p) => p.evaluate(() => {
    const o = window.dkLite;
    return JSON.stringify([Math.round(o.oyunAn), o.kayma, o.puan, o.hamle, o.duraklatildi, o.bolum.no, o.musteriYerleri.map((m) => m && [m.durum, m.sabir])]);
  });

  for (const dil of ['tr', 'en', 'pt']) {
    const p = await ac(DIK, true, dil);
    bekle(!(await varMi(p)), `${dil}: dik telefonda ekran çıktı`);
    await p.evaluate(() => window.dkLite.bolumBaslat(5));
    await p.touchscreen.tap(195, 420);
    await p.waitForTimeout(1500);
    const yer = await p.evaluate(() => JSON.stringify(window.dkLite.y));
    if (dil === 'tr') await cek(p, 'oyun-dik-once-390x844');
    await p.setViewportSize(YAN);
    await p.waitForTimeout(300);
    bekle(await varMi(p), `${dil}: yan telefonda ekran çıkmadı`);
    await cek(p, `yan-${dil}-844x390`);
    const once = await durum(p);
    bekle((await p.evaluate(() => window.sesBaglami?.state)) === 'suspended', `${dil}: ses durmadı`);
    await p.touchscreen.tap(422, 195); // yan ekrana dokunmak sesi açmaz, oyuna geçmez
    await p.waitForTimeout(1500);
    bekle((await p.evaluate(() => window.sesBaglami?.state)) === 'suspended', `${dil}: yan ekranda dokununca ses açıldı`);
    bekle(once === (await durum(p)), `${dil}: yan dururken oyun ilerledi`);
    await p.setViewportSize(DIK);
    await p.waitForTimeout(60);
    const sonra = JSON.parse(await durum(p));
    bekle(sonra[0] - JSON.parse(once)[0] < 400, `${dil}: dik tutunca saat atladı`);
    await p.waitForTimeout(600);
    bekle(!(await varMi(p)), `${dil}: dik tutunca ekran kalkmadı`);
    bekle(JSON.parse(await durum(p))[0] > sonra[0], `${dil}: dik tutunca oyun sürmedi`);
    bekle((await p.evaluate(() => window.sesBaglami?.state)) === 'running', `${dil}: dik tutunca ses gelmedi`);
    bekle(yer === (await p.evaluate(() => JSON.stringify(window.dkLite.y))), `${dil}: yerleşim eskisi gibi değil`);
    if (dil === 'tr') await cek(p, 'oyun-dik-sonra-390x844');
    // Duraklatılmışken yan çevirip dik tutunca duraklatma sürer.
    await p.evaluate(() => window.dkLite.duraklat());
    await p.setViewportSize(YAN); await p.waitForTimeout(100);
    await p.setViewportSize(DIK); await p.waitForTimeout(200);
    bekle(await p.evaluate(() => window.dkLite.duraklatildi), `${dil}: duraklatma bozuldu`);
    await p.context().close();
  }
  // Oyun yan telefonda açılır, sonra dik tutulur.
  const p = await ac(YAN, true);
  bekle(await varMi(p), 'yan açılışta ekran çıkmadı');
  await p.setViewportSize({ width: 360, height: 640 }); await p.waitForTimeout(300);
  bekle(!(await varMi(p)), 'yan açılıştan sonra ekran kalkmadı');
  await cek(p, 'yan-acilistan-sonra-360x640');
  // Çıkmaması gereken yerler.
  for (const [ad, v, dokunmatik] of [
    ['tablet-yatay-1024x768', { width: 1024, height: 768 }, true],
    ['kucuk-tablet-yatay-960x600', { width: 960, height: 600 }, true],
    ['bilgisayar-1280x800', { width: 1280, height: 800 }, false],
    ['bilgisayar-kisa-pencere-844x390', YAN, false],
    ['dik-telefon-klavye-acik-360x300', { width: 360, height: 300 }, true],
  ]) {
    const s = await ac(v, dokunmatik);
    bekle(!(await varMi(s)), `${ad}: ekran çıktı, çıkmamalı`);
    await cek(s, ad);
    await s.context().close();
  }
  await b.close();
  if (hatalar.length) { console.error('dik-tut-denetimi:\n  - ' + hatalar.join('\n  - ')); process.exit(1); }
  console.log('Dik tut ekranı: üç dilde ve bütün boylarda doğru.');
})();
