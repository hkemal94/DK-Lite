// Hata avında bulunup düzeltilen hataların kalıcı denemesi (24 Aralık 2026; tasarım belgesi 1.23). Tarayıcıda telefon
// taklidi; gerçek telefonun yerine geçmez. Bakılanlar:
//   1. can 0 iken yarıda bırakılan bölüm "Devam Et" ile oynanmaz (Bölümler, Günlük Bölüm, etkinlik);
//   2. hızlı iki kaydırma bölüm açmaz, Mağaza'da satın aldırmaz; hızlı gerçek dokunuşların hepsi sayılır, büyütme engeli durur;
//   3. telefonun saati geri alınınca can sayacı ve ödül düğmeleri takılmaz; saati geri alıp yerine getirmek can ya da ödül vermez;
//   4. iki ve üç çeşitli balonda ×N rozetinin üstünü kuyruk ya da yandaki simge örtmez;
//   5. Mola'daki "Baştan Başla" önce sorar: Vazgeç ve geri tuşu Mola'ya döner, onayda yalnız 1 can gider (1.27);
//   6. Günlük Ödül günde bir kez kendiliğinden açılır, kapatılırsa Günlük Bölüm takviminde bekler (1.27); telefonun
//      tarihi geri alınınca alınmış ödül yeniden açılmaz, yanlış ileri alınmış tarih düzeltilince de kilitli kalmaz (2.00).
// Pencere başlığı ile köşe düğmesi: araclar/ekran-denetimi.cjs (BOYUT='800x1280').
// Çalıştırma: araclar/telefon-denetimi.cjs ile aynı derleme ve önizleme; sonra
//   node araclar/hata-denetimi.cjs            (ADRES=… başka adres, CIKTI=klasör: görüntüleri kaydeder)
const { chromium } = require('playwright');
const path = require('path');
const ADRES = process.env.ADRES || 'http://localhost:4174/?denetim';
const CIKTI = process.env.CIKTI;
const DK = 60e3;
const SAAT = 60 * DK;
const GUN = 24 * SAAT;
// Sabit saat: 30 Aralık 2026, 12:00 (İstanbul); Yılbaşı etkinliği açık (2.0.0 takvimi).
const BASLANGIC = Date.parse('2026-12-30T12:00:00+03:00');

// 2.0.0 rozetleri kayıtta alınmış gelir: sayısı dolmuş rozet ilk açılışta ödül (altın, can) verdiği için, alınmamış olsa
// aşağıdaki para ve can hesapları oynardı. Rozetlerin kendi denemesi: araclar/gecis-denetimi.mjs.
const ROZETLER = ['bolum', 'musteri', 'yildiz', 'ustuste', 'urun', 'gun', 'temiz', 'etkinlik'].flatMap((k) => ['bronz', 'gumus', 'altin'].map((d) => `${k}-${d}`));

const kayit = ({ acik = 30, can = 5, para = 0, ek = {} } = {}) => ({
  'dk-lite-ogretici': '1',
  'dk-lite-nasil': '1',
  'dk-lite-kayit': JSON.stringify({ acik, yildizlar: new Array(acik - 1).fill(3) }),
  'dk-lite-yardim': JSON.stringify({ adet: { 'bant-bosalt': 1, karistir: 1, 'sabir-durdur': 1, 'fazla-bant': 1, 'ek-sutun': 1, 'ek-hamle': 0, hiz: 1 }, seri: 0, gunlukSira: 2, gunlukTarih: '2026-12-30' }),
  'dk-lite-can': JSON.stringify({ can, sonDolum: BASLANGIC, sinirsizBitis: 0 }),
  'dk-lite-koleksiyon': JSON.stringify({ para, eskiYildizParasi: true, temalar: ['mor'], tema: 'mor', kostumler: ['klasik'], kostum: 'klasik', rozetler: ROZETLER, kartlar: [] }),
  ...ek,
});

// Oyundan önce çalışır: kayıt yazılır, saat sabit andan akar; `KAYMA` (ms) telefonun saatinin değiştirilmesidir, yenilemede kalır.
function hazirla({ k, baslangic }) {
  for (const [a, d] of Object.entries(k)) if (localStorage.getItem(a) === null) localStorage.setItem(a, d);
  const Asil = Date;
  const ilk = Number(sessionStorage.getItem('_ilk')) || Asil.now();
  sessionStorage.setItem('_ilk', String(ilk));
  window.KAYMA = Number(sessionStorage.getItem('_kayma')) || 0;
  window.saatiKaydir = (ms) => { window.KAYMA += ms; sessionStorage.setItem('_kayma', String(window.KAYMA)); };
  const simdi = () => baslangic + (Asil.now() - ilk) + window.KAYMA;
  window.Date = class extends Asil { constructor(...a) { a.length ? super(...a) : super(simdi()); } static now() { return simdi(); } };
}

(async () => {
  const b = await chromium.launch();
  const hatalar = [];
  const ac = async ({ k = kayit(), boy = { width: 360, height: 640 } } = {}) => {
    const c = await b.newContext({ viewport: boy, hasTouch: true, isMobile: true, deviceScaleFactor: 2, timezoneId: 'Europe/Istanbul', locale: 'tr-TR' });
    await c.addInitScript(hazirla, { k, baslangic: BASLANGIC });
    const p = await c.newPage();
    p.on('pageerror', (e) => hatalar.push(`sayfa hatası: ${e.message}`));
    await p.goto(ADRES);
    await p.waitForTimeout(500);
    return p;
  };
  const bekle = (kosul, yazi) => { if (!kosul) hatalar.push(yazi); };
  const cek = (p, ad) => (CIKTI ? p.screenshot({ path: path.join(CIKTI, `${ad}.png`) }) : null);
  const orta = async (p, s) => { const r = await p.locator(s).first().boundingBox(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  const dokun = async (p, s, ara = 350) => { const o = await orta(p, s); await p.touchscreen.tap(o.x, o.y); await p.waitForTimeout(ara); };
  const oku = (p, ad) => p.evaluate((a) => JSON.parse(localStorage.getItem(a) ?? 'null'), ad);
  const durum = (p) => p.evaluate(() => { const o = window.dkLite; return { no: o.bolum?.no, oynuyor: o.basladi && !o.bitti && !o.girisAcik && !o.listeAcik, giris: o.girisAcik }; });

  // 1. Son canla süren bölüm bekletilir, başka bölüm seçilir: can gider, "Can yok"; girişte "Başla", o da bölüm açmaz.
  const YOLLAR = {
    bolumler: async (p) => { await dokun(p, '#giris-bolumler', 700); await dokun(p, '#liste [data-no="28"]'); },
    gunluk: async (p) => { await dokun(p, '#giris-gunluk-bolum', 500); await p.locator('#gunluk-bolum button', { hasText: 'Oyna' }).tap(); },
    etkinlik: async (p) => { await dokun(p, '.giris-etkinlik', 500); await p.locator('#etkinlik button', { hasText: 'Oyna' }).first().tap(); },
  };
  for (const [ad, yol] of Object.entries(YOLLAR)) for (const can of [1, 2]) {
    const p = await ac({ k: kayit({ can }) });
    await dokun(p, '#giris-basla', 900);
    await dokun(p, '#duraklat');
    await dokun(p, '#menu-ana-sayfa');
    bekle((await p.locator('#giris-basla').innerText()).split('\n')[0] === 'Devam et', `${ad}: bölüm beklemiyor`);
    await yol(p);
    await p.waitForTimeout(500);
    const kalan = (await oku(p, 'dk-lite-can')).can;
    bekle(kalan === can - 1, `${ad}, ${can} can: kalan can ${kalan}`);
    if (can === 2) {
      bekle((await durum(p)).oynuyor, `${ad}: can varken yeni bölüm başlamadı`);
    } else {
      bekle(await p.locator('.can-yok-ortu').isVisible(), `${ad}: "Can yok" çıkmadı`);
      await p.locator('.can-yok-ortu .odul-tamam').tap();
      await p.waitForTimeout(300);
      const yazi = (await p.locator('#giris-basla').innerText()).split('\n')[0];
      bekle(yazi === 'Oyna', `${ad}: can 0 iken girişte "${yazi}" yazıyor`);
      await cek(p, `can0-giris-${ad}`);
      await dokun(p, '#giris-basla', 600);
      bekle((await durum(p)).giris, `${ad}: can 0 iken bölüm oynanıyor`);
      bekle(await p.locator('.can-yok-ortu').isVisible(), `${ad}: Başla "Can yok" demedi`);
      await cek(p, `can0-basla-${ad}`);
    }
    await p.context().close();
  }

  // 2. Kaydırma ve hızlı dokunuş. Dokunma olayları tarayıcının kendi yolundan gönderilir.
  const parmak = async (p) => {
    const cdp = await p.context().newCDPSession(p);
    const gonder = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    return {
      gonder,
      kaydir: async (x, y, dy) => {
        await gonder('touchStart', [{ x, y }]);
        for (let i = 1; i <= 4; i++) await gonder('touchMove', [{ x, y: y + (dy * i) / 4 }]);
        await gonder('touchEnd', []);
      },
      dokun: (x, y) => Promise.all([gonder('touchStart', [{ x, y }]), gonder('touchEnd', [])]),
    };
  };
  {
    const p = await ac({ k: kayit({ acik: 25 }) });
    await dokun(p, '#giris-bolumler', 700);
    const f = await parmak(p);
    const yer = () => p.evaluate(() => Math.max(...[...document.querySelectorAll('#liste, #liste *')].filter((e) => e.scrollHeight > e.clientHeight + 5).map((e) => e.scrollTop)));
    const once = await yer();
    // Kaydırma açık bölümlerin kutularından başlar.
    const kutu = await p.evaluate(() => { const r = [...document.querySelectorAll('#liste [data-no]')].map((e) => e.getBoundingClientRect()).filter((r) => r.top > 150 && r.bottom < innerHeight - 180)[0]; return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    for (let i = 0; i < 3; i++) await f.kaydir(kutu.x, kutu.y, 120);
    await p.waitForTimeout(500);
    const d = await durum(p);
    bekle(!d.oynuyor, `hızlı kaydırma bölüm ${d.no}'i açtı`);
    if (!d.oynuyor) {
      bekle((await yer()) !== once, 'kaydırma listeyi kaydırmadı');
      // Kaydırmanın hemen ardından gelen gerçek dokunuş bölümü açar.
      const hedef = await p.evaluate(() => { const r = [...document.querySelectorAll('#liste [data-no]')].filter((e) => Number(e.dataset.no) < 25).map((e) => e.getBoundingClientRect()).filter((r) => r.top > 150 && r.bottom < innerHeight - 100)[0]; return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
      await f.dokun(hedef.x, hedef.y);
      await p.waitForTimeout(600);
      bekle((await durum(p)).oynuyor, 'kaydırmadan sonraki dokunuş bölümü açmadı');
    }
    await p.context().close();
  }
  // Mağaza kısa ekranda kayar: fiyat düğmesinden başlayan hızlı kaydırmalar satın aldırmaz; hızlı iki dokunuş yalnız sorar.
  {
    const p = await ac({ k: kayit({ para: 5000 }), boy: { width: 360, height: 560 } });
    await p.evaluate(() => window.dkLite.magazaAc('yardim'));
    await p.waitForTimeout(500);
    const f = await parmak(p);
    const para = async () => (await oku(p, 'dk-lite-koleksiyon')).para;
    const dugme = await p.evaluate(() => { const i = document.querySelector('#magaza .album-izgara').getBoundingClientRect(); const r = [...document.querySelectorAll('#magaza .magaza-al')].map((e) => e.getBoundingClientRect()).filter((r) => r.bottom < i.bottom).pop(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    for (const dy of [-60, 60, -60, 60, -60, 60]) await f.kaydir(dugme.x, dugme.y, dy);
    await p.waitForTimeout(400);
    bekle((await para()) === 5000, `Mağaza'da kaydırma satın aldırdı (para 5000 → ${await para()})`);
    await cek(p, 'magaza-kaydirma');
    await p.evaluate(() => { document.querySelector('#magaza .album-izgara').scrollTop = 0; });
    await p.waitForTimeout(500);
    const ilk = await para();
    const al = await orta(p, '#magaza .magaza-al');
    await f.dokun(al.x, al.y);
    await f.dokun(al.x, al.y);
    await p.waitForTimeout(500);
    const fiyat = Number(await p.locator('#magaza .magaza-al').first().innerText());
    // Satın alma önce sorar (Kemal, 1 Ocak 2027): hızlı iki dokunuş yalnız soruyu açar; Vazgeç ve geri almaz, "al" bir kez alır.
    const soru = () => p.locator('#magaza-al-sor').count();
    bekle((await soru()) === 1 && ilk === (await para()), `Mağaza'da hızlı iki dokunuş sormadan aldı (para ${ilk} → ${await para()}, soru ${await soru()})`);
    await dokun(p, '#magaza-al-sor-vazgec', 400);
    bekle((await soru()) === 0 && ilk === (await para()) && (await p.locator('#magaza').count()) === 1, 'Mağaza sorusunda Vazgeç altın harcadı ya da Mağaza kapandı');
    for (const sekme of ['yardim', 'tema', 'kostum']) {
      await p.evaluate((x) => window.dkLite.magazaAc(x), sekme);
      await p.waitForTimeout(300);
      const sayi = await p.locator('#magaza .magaza-al:not(.kapali):has(svg)').count();
      for (let i = 0; i < sayi; i++) {
        const once = await para();
        const d = p.locator('#magaza .magaza-al:not(.kapali):has(svg)').nth(i);
        const ucret = Number(await d.innerText());
        await d.click();
        await p.waitForTimeout(500);
        bekle((await soru()) === 1 && once === (await para()), `Mağaza ${sekme} ${i}: sormadan aldı`);
        bekle((await p.locator('#magaza-al-sor').innerText()).includes(String(ucret)), `Mağaza ${sekme} ${i}: soruda fiyat yok ya da farklı`);
        await p.evaluate(() => window.dkLite.geriTusu());
        await p.waitForTimeout(200);
        bekle((await soru()) === 0 && once === (await para()), `Mağaza ${sekme} ${i}: geri tuşu soruyu kapatmadı ya da altın harcadı`);
      }
    }
    await p.evaluate(() => window.dkLite.magazaAc('yardim'));
    await p.waitForTimeout(300);
    await p.locator('#magaza .magaza-al').first().click();
    await p.waitForTimeout(600);
    const alBtn = await orta(p, '#magaza-al-sor-dugme');
    await f.dokun(alBtn.x, alBtn.y);
    await f.dokun(alBtn.x, alBtn.y);
    await p.waitForTimeout(500);
    bekle(ilk - (await para()) === fiyat && (await soru()) === 0, `Mağaza'da "al"a hızlı iki dokunuş ${(ilk - (await para())) / fiyat} kez aldı`);
    await p.context().close();
  }
  // Hızlı dokunuşlar: beşi de sayılır, ikincisinde tarayıcının büyütmesi engellenir. Üst üste binen iki parmak da sayılır.
  {
    const p = await ac();
    await dokun(p, '#giris-basla', 900);
    const f = await parmak(p);
    await p.evaluate(() => {
      window.SAYI = []; window.ENGEL = [];
      for (const s of document.querySelectorAll('.yardim-dugme, .sutun')) s.addEventListener('click', (e) => { e.stopImmediatePropagation(); window.SAYI.push([...document.querySelectorAll('.sutun')].indexOf(s)); }, true);
      for (const s of document.querySelectorAll('.sutun')) s.setAttribute('role', 'button');
      window.addEventListener('touchend', (e) => window.ENGEL.push(e.defaultPrevented));
    });
    const s = await p.evaluate(() => [...document.querySelectorAll('.sutun')].slice(0, 2).map((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }));
    await Promise.all(Array.from({ length: 5 }, () => f.dokun(s[0].x, s[0].y))); // beklemeden sıraya konur: yavaş bilgisayarda da hızlı kalsın
    await p.waitForTimeout(300);
    const [sayi, engel] = await p.evaluate(() => [window.SAYI.length, window.ENGEL]);
    bekle(sayi === 5, `hızlı 5 dokunuşun ${sayi} tanesi sayıldı`);
    bekle(engel.slice(1).every(Boolean), 'hızlı ikinci dokunuşta büyütme engellenmedi');
    await p.waitForTimeout(400);
    await p.evaluate(() => (window.SAYI = []));
    await f.gonder('touchStart', [{ ...s[0], id: 0 }]);
    await f.gonder('touchStart', [{ ...s[0], id: 0 }, { ...s[1], id: 1 }]);
    await f.gonder('touchEnd', [{ ...s[0], id: 0 }]); // ilk parmak kalkar, ikincisi hâlâ basılı
    await f.gonder('touchEnd', []);
    await p.waitForTimeout(300);
    const iki = await p.evaluate(() => window.SAYI);
    bekle(iki.includes(1), 'üst üste binen iki parmağın ikincisi sayılmadı');
    await p.context().close();
  }

  // 3. Telefonun saati. Sayaç yazısı girişteki can göstergesinden okunur.
  const kaydir = (p, ms, yenile) => p.evaluate((m) => window.saatiKaydir(m), ms).then(async () => { if (yenile) await p.reload(); await p.waitForTimeout(yenile ? 600 : 1300); });
  const canSay = async (p) => Number(await p.locator('.giris-can .can-sayi').innerText());
  const sayac = async (p) => (await p.locator('.giris-can .can-sure').innerText()).split(':').reduce((a, x) => a * 60 + Number(x), 0);
  for (const yenile of [false, true]) {
    const ad = yenile ? 'kapatıp açınca' : 'oyun açıkken';
    const p = await ac({ k: kayit({ can: 2 }) });
    await kaydir(p, -3 * SAAT, yenile);
    bekle((await canSay(p)) === 2 && (await sayac(p)) <= 15 * 60, `saat geri, ${ad}: can ${await canSay(p)}, sayaç ${await p.locator('.giris-can .can-sure').innerText()}`);
    await cek(p, `saat-geri-${yenile ? 'yeni-acilis' : 'acikken'}`);
    await kaydir(p, 3 * SAAT, yenile);
    bekle((await canSay(p)) === 2, `saati geri alıp yerine getirmek can verdi, ${ad}: ${await canSay(p)}`);
    await kaydir(p, 15 * DK, yenile);
    bekle((await canSay(p)) === 3, `saat yerine geldikten 15 dk sonra can ${await canSay(p)} (3 olmalı), ${ad}`);
    await kaydir(p, -GUN, yenile);
    await kaydir(p, 15 * DK, yenile);
    bekle((await canSay(p)) === 4, `saat geri alındıktan 15 dk sonra can ${await canSay(p)} (4 olmalı), ${ad}`);
    await p.context().close();
  }
  {
    const p = await ac({ k: kayit({ can: 2 }) });
    await kaydir(p, 31 * DK, true);
    bekle((await canSay(p)) === 4, `oyun kapalıyken 31 dakikada can ${await canSay(p)} (4 olmalı)`);
    await p.context().close();
  }
  // Ödül düğmesi (Mağaza'daki para ödülü): bekleme 5 dk, günde 5 (ayar dosyasından).
  const { gundeEnCok, aradaDk } = require('../src/veri/oyun-ayarlari.json').reklam.para;
  const odul = async (p) => {
    await p.evaluate(() => { document.querySelector('#magaza')?.remove(); window.dkLite.magazaAc(); });
    await p.waitForTimeout(150);
    return (await p.locator('#para-reklam').count()) === 1;
  };
  const al = async (p) => { const v = await odul(p); if (v) await dokun(p, '#para-reklam', 200); return v; };
  for (const yenile of [false, true]) {
    const ad = yenile ? 'kapatıp açınca' : 'oyun açıkken';
    const p = await ac();
    bekle(await al(p), 'para ödülü yok');
    bekle(!(await odul(p)), 'ödül beklemesi işlemiyor');
    await kaydir(p, -3 * SAAT, yenile);
    bekle(!(await odul(p)), `saati geri almak ödülün beklemesini atlattı, ${ad}`);
    await kaydir(p, 3 * SAAT, yenile);
    bekle(!(await odul(p)), `saati geri alıp yerine getirmek ödülün beklemesini atlattı, ${ad}`);
    await kaydir(p, -3 * SAAT, yenile);
    await odul(p);
    await kaydir(p, aradaDk * DK, yenile);
    bekle(await odul(p), `saat geri alındıktan ${aradaDk} dk sonra ödül düğmesi gelmedi, ${ad}`);
    await p.context().close();

    // Günlük sınır dolunca tarihi geri almak ya da geri alıp yerine getirmek yeni hak vermez; ertesi gün verir.
    const q = await ac();
    for (let i = 0; i < gundeEnCok; i++) { bekle(await al(q), `${i + 1}. ödül yok`); await kaydir(q, (aradaDk + 1) * DK, false); }
    bekle(!(await odul(q)), 'günlük sınır işlemiyor');
    await kaydir(q, -GUN, yenile);
    await odul(q);
    await kaydir(q, (aradaDk + 1) * DK, yenile);
    bekle(!(await odul(q)), `tarihi geri almak yeni ödül hakkı verdi, ${ad}`);
    await kaydir(q, GUN, yenile);
    bekle(!(await odul(q)), `tarihi geri alıp yerine getirmek yeni ödül hakkı verdi, ${ad}`);
    await kaydir(q, GUN, yenile);
    bekle(await odul(q), `ertesi gün ödül gelmedi, ${ad}`);
    await q.context().close();
  }

  // 4. Rozetin üstünde ne var: rozetin içindeki noktalarda en üstteki öğe rozetin kendisi olmalı (kuyruk balonun parçasıdır).
  for (const boy of [{ width: 360, height: 640 }, { width: 390, height: 844 }, { width: 412, height: 915 }]) {
    const p = await ac({ k: kayit({ acik: 600 }), boy });
    let bakilan = 0;
    for (const no of [14, 17, 60, 91, 570]) {
      const ortulen = await p.evaluate(async (n) => {
        const o = window.dkLite;
        o.bolumBaslat(n);
        document.querySelectorAll('.odul-ortu, .seri-afis').forEach((e) => e.remove());
        await new Promise((r) => setTimeout(r, 300));
        const c = [];
        const rozetler = [...document.querySelectorAll('.musteri .istek.coklu .adet')];
        for (const r of rozetler) r.style.pointerEvents = 'auto';
        for (const r of rozetler) {
          const k = r.getBoundingClientRect();
          let kapali = 0, hepsi = 0;
          for (let x = k.left + 4; x < k.right - 3; x += 1) for (let y = k.top + 3; y < k.bottom - 2; y += 1) {
            hepsi++;
            if (document.elementFromPoint(x, y) !== r) kapali++;
          }
          c.push({ yazi: r.textContent, oran: kapali / hepsi });
        }
        return c;
      }, no);
      bakilan += ortulen.length;
      if (no === 17) await cek(p, `balon-17-${boy.width}x${boy.height}`);
      for (const o of ortulen) bekle(o.oran === 0, `${boy.width}x${boy.height} bölüm ${no}: "${o.yazi}" rozetinin %${Math.round(100 * o.oran)}'i örtülü`);
    }
    bekle(bakilan > 5, `balon denemesi yeterli rozet bulamadı (${bakilan})`);
    await p.context().close();
  }

  // 5. "Baştan Başla" (Kemal, 29 Aralık 2026). Numaralı, günlük, etkinlik, son can, sınırsız can, Sürekli Mod, 0. bölüm.
  const HEPSI = require('../src/veri/oyun-ayarlari.json').bolumSayisi;
  const sinirsiz = { 'dk-lite-can': JSON.stringify({ can: 5, sonDolum: BASLANGIC, sinirsizBitis: BASLANGIC + SAAT }) };
  const seriKayit = (o) => { const k = kayit(o); k['dk-lite-yardim'] = JSON.stringify({ ...JSON.parse(k['dk-lite-yardim']), seri: 4 }); return k; };
  const BASTAN = [
    ['numaralı', seriKayit(), 'o.bolumBaslat(28)', 'son', 4, '1 can gider'],
    ['günlük', seriKayit(), "o.gunlukBaslat('2026-12-30')", 'son', 4, '1 can gider'],
    ['etkinlik', seriKayit(), 'o.etkinlikBaslat(1)', 'son', 4, '1 can gider'],
    ['son can', seriKayit({ can: 1 }), 'o.bolumBaslat(28)', 'can-yok', 0, '1 can gider'],
    ['sınırsız can', seriKayit({ ek: sinirsiz }), 'o.bolumBaslat(28)', 'son', 5, 'can gitmez'],
    ['Sürekli Mod', seriKayit({ acik: HEPSI, ek: { 'dk-lite-kayit': JSON.stringify({ acik: HEPSI, yildizlar: new Array(HEPSI).fill(3) }) } }), 'o.sonsuzBaslat()', 'son', 4, '1 can gider'],
  ];
  for (const [ad, k, is, son, canSon, yazi] of BASTAN) {
    const p = await ac({ k });
    await p.evaluate(`(() => { const o = window.dkLite; ${is}; document.querySelectorAll('.odul-ortu').forEach((e) => e.remove()); })()`);
    await p.waitForTimeout(600);
    const kimlik = () => p.evaluate(() => { const c = window.dkLite.bolum; return JSON.stringify([c.no, c.gunluk ?? '', c.etkinlik?.sira ?? 0, c.asama ?? 0]); });
    const bakis = () => p.evaluate(() => ({
      can: JSON.parse(localStorage.getItem('dk-lite-can') ?? '{"can":5}').can,
      seri: JSON.parse(localStorage.getItem('dk-lite-yardim')).seri,
      soru: document.querySelectorAll('#birak-onay').length,
      mola: !document.querySelector('#menu-bastan').closest('.son').classList.contains('gizli'),
      durdu: window.dkLite.duraklatildi, hamle: window.dkLite.hamle,
    }));
    const bolum = await kimlik();
    await dokun(p, '#duraklat', 500);
    await p.evaluate(() => { window.dkLite.hamle = 7; }); // yeni başlayan bölümde 0 olur
    const once = await bakis();
    const ayni = (d, ne) => bekle(!d.soru && d.mola && d.durdu && d.can === once.can && d.seri === 4 && d.hamle === 7, `Baştan Başla, ${ad}: ${ne} Mola'ya olduğu gibi dönmedi ${JSON.stringify(d)}`);
    await dokun(p, '#menu-bastan', 500);
    const d = await bakis();
    bekle(d.soru === 1 && d.can === once.can && d.seri === 4, `Baştan Başla, ${ad}: sormadan başladı ${JSON.stringify(d)}`);
    if (d.soru === 1) {
      bekle((await p.locator('#birak-onay').innerText()).includes(yazi), `Baştan Başla, ${ad}: "${yazi}" yazmıyor`);
      await cek(p, `bastan-basla-${ad.replaceAll(' ', '-')}`);
      await p.locator('#birak-onay button', { hasText: 'Vazgeç' }).tap();
      await p.waitForTimeout(300);
      ayni(await bakis(), 'Vazgeç');
      await dokun(p, '#menu-bastan', 500);
      await p.evaluate(() => window.dkLite.geriTusu());
      await p.waitForTimeout(300);
      ayni(await bakis(), 'geri tuşu');
      await dokun(p, '#menu-bastan', 500);
      await dokun(p, '#birak-evet', 700);
      const e = await bakis();
      bekle(!e.soru && e.can === canSon && e.seri === 0, `Baştan Başla, ${ad}: onaydan sonra soru ${e.soru}, can ${e.can} (${canSon} olmalı), seri ${e.seri}`);
      if (son === 'son') bekle((await durum(p)).oynuyor && !e.durdu && !e.mola && e.hamle === 0 && (await kimlik()) === bolum, `Baştan Başla, ${ad}: aynı bölüm baştan başlamadı`);
      else bekle((await p.locator('.can-yok-ortu').isVisible()) && (await durum(p)).giris, `Baştan Başla, ${ad}: "Can yok" çıkmadı`);
    }
    await p.context().close();
  }
  {
    const p = await ac();
    await p.evaluate(() => window.dkLite.bolumBaslat(0));
    await p.waitForTimeout(600);
    await dokun(p, '#duraklat', 500);
    await dokun(p, '#menu-bastan', 600);
    bekle((await p.locator('#birak-onay').count()) === 0 && !(await p.evaluate(() => window.dkLite.duraklatildi)) && (await oku(p, 'dk-lite-can')).can === 5, '0. bölümde Baştan Başla sordu ya da can götürdü');
    await p.context().close();
  }

  // 6. Günlük Ödül (Kemal, 29 Aralık 2026). Kayıt 1.0.4'ten kalma gibi: "kendiliğinden açıldı" alanı yok.
  try {
    const eski = () => { const k = kayit(); k['dk-lite-yardim'] = JSON.stringify({ ...JSON.parse(k['dk-lite-yardim']), gunlukSira: 1, gunlukTarih: '2026-12-29' }); return k; };
    const acik = (p) => p.locator('#gunluk').count();
    const isaret = (p) => p.locator('#giris-gunluk-bolum .gunluk-dugme-odul').count();
    const kapat = async (p) => { await p.locator('#gunluk-kapat').tap(); await p.waitForTimeout(300); };
    const p = await ac({ k: eski() });
    bekle((await acik(p)) === 1, 'Günlük Ödül ilk girişte açılmadı');
    await kapat(p);
    bekle((await isaret(p)) === 1, 'ödül beklerken Günlük Bölüm düğmesinde işaret yok');
    await cek(p, 'odul-bekliyor-giris');
    await dokun(p, '#giris-bolumler', 600);
    await p.evaluate(() => window.dkLite.haritaGeri());
    await p.waitForTimeout(300);
    bekle((await acik(p)) === 0, "Bölümler'den dönünce Günlük Ödül yeniden açıldı");
    await dokun(p, '#giris-basla', 900);
    await dokun(p, '#duraklat');
    await dokun(p, '#menu-ana-sayfa');
    bekle((await acik(p)) === 0 && (await durum(p)).giris, 'oyundan dönünce Günlük Ödül yeniden açıldı');
    await kaydir(p, SAAT, true);
    bekle((await acik(p)) === 0, 'aynı gün yeniden açılışta Günlük Ödül yeniden açıldı');
    bekle((await isaret(p)) === 1, 'yeniden açılışta işaret yok');
    // Takvimden alınır; kapatılırsa satır kalır.
    await dokun(p, '#giris-gunluk-bolum', 500);
    await cek(p, 'odul-takvimde');
    await dokun(p, '#takvim-odul-al', 500);
    bekle((await p.locator('#gunluk').getAttribute('data-gun')) === '3', 'takvimdeki "Al" 3. günün penceresini açmadı');
    await kapat(p);
    bekle((await p.locator('#takvim-odul').count()) === 1, 'pencere kapanınca takvimdeki satır kalktı');
    const para = (await oku(p, 'dk-lite-koleksiyon')).para;
    await dokun(p, '#takvim-odul-al', 500);
    await dokun(p, '#gunluk .gunluk-al', 500);
    bekle((await oku(p, 'dk-lite-koleksiyon')).para > para && (await oku(p, 'dk-lite-yardim')).gunlukTarih === '2026-12-30', 'takvimden ödül alınmadı');
    while (await p.locator('.odul-ortu:not(#gunluk-bolum) .odul-tamam').count()) { await p.locator('.odul-ortu:not(#gunluk-bolum) .odul-tamam').last().tap(); await p.waitForTimeout(300); }
    bekle((await p.locator('#gunluk-bolum').count()) === 1 && (await p.locator('#takvim-odul').count()) === 0 && (await isaret(p)) === 0, 'ödül alınınca satır ya da işaret kalktı görünmüyor');
    await p.evaluate(() => document.querySelector('#gunluk-bolum-kapat').click());
    await p.evaluate(() => window.dkLite.gunlukTakvimAc());
    bekle((await p.locator('#takvim-odul').count()) === 0, 'ödül alındı, takvim yeniden açılınca satır var');
    // Ertesi gün: uygulama yeniden açılınca; daha sonraki gün: açık kalan oyunda Bölümler'den dönünce.
    await kaydir(p, GUN, true);
    bekle((await acik(p)) === 1 && (await p.locator('#gunluk').getAttribute('data-gun')) === '4', 'ertesi gün Günlük Ödül 4. günle açılmadı');
    await kapat(p);
    await kaydir(p, GUN, false);
    await p.evaluate(() => { window.dkLite.listeAc('giris'); window.dkLite.haritaGeri(); });
    bekle((await acik(p)) === 1, 'gün dönünce Günlük Ödül açılmadı');
    await kapat(p);
    // Telefonun tarihi değişip yerine gelince aynı gün yeniden açılmaz; pencere takılı kalmaz. Bugün 1 Ocak, son ödül 30 Aralık:
    // on gün geride ödül zaten alınmış sayılır, pencere de açılmaz (Kemal, 30 Aralık 2026); ileride açılır.
    for (const yon of [-10, 10]) {
      await kaydir(p, yon * GUN, true);
      bekle((await acik(p)) === (yon > 0 ? 1 : 0), `tarih ${yon} gün oynayınca Günlük Ödül ${yon > 0 ? 'açılmadı' : 'yeniden açıldı'}`);
      if (await acik(p)) await kapat(p);
      await kaydir(p, -yon * GUN, true);
      bekle((await acik(p)) === 0, `tarih ${yon} gün oynayıp yerine gelince pencere aynı gün yeniden açıldı`);
      bekle((await isaret(p)) === 1, `tarih ${yon} gün oynayıp yerine gelince bekleyen ödül kayboldu`);
    }
    await kaydir(p, GUN, true);
    bekle((await acik(p)) === 1, 'tarih yerine geldikten sonraki gün pencere açılmadı');
    await p.context().close();
    // Telefonun tarihi geri alınınca alınmış ödül yeniden açılmaz (Kemal, 30 Aralık 2026). Son ödül 30 Aralık'ta, 3. gün.
    const AD = (g) => `son ödülden ${Math.abs(g)} gün ${g < 0 ? 'önce' : 'sonra'}`;
    const TURLAR = {
      // Geri, ileri, yine geri: son alınan güne kadar hiçbir gün ödül vermez; geçilince seri kaldığı yerden sürer.
      'küçük oynama': [[-1, null], [0, null], [-3, null], [-2, null], [-1, null], [0, null], [1, 4]],
      'yerine gelen saat': [[-40, null], [0, null], [1, 4]],
      // Saati yanlışlıkla çok ileride kalmış oyuncu: düzelttiği gün ödül yok, ertesi gün var; kilitli kalmaz.
      'düzeltilen saat': [[-40, null], [-39, 4]],
    };
    for (const [ad, adimlar] of Object.entries(TURLAR)) {
      const r = await ac({ k: kayit() });
      let simdi = 0;
      for (const [gun, beklenen] of adimlar) {
        await kaydir(r, (gun - simdi) * GUN, true);
        simdi = gun;
        const acilan = (await acik(r)) ? Number(await r.locator('#gunluk').getAttribute('data-gun')) : null;
        bekle(acilan === beklenen && (await isaret(r)) === (beklenen ? 1 : 0), `${ad}, ${AD(gun)}: Günlük Ödül ${acilan ?? 'yok'}, beklenen ${beklenen ?? 'yok'}`);
        if (acilan) await kapat(r);
      }
      await r.context().close();
    }
    // Yeni oyuncu: 0. bölümden önce ne pencere ne satır ne işaret.
    const k = eski();
    delete k['dk-lite-ogretici'];
    k['dk-lite-kayit'] = JSON.stringify({ acik: 1, yildizlar: [] });
    const q = await ac({ k });
    await q.evaluate(() => window.dkLite.gunlukTakvimAc());
    bekle((await acik(q)) + (await isaret(q)) + (await q.locator('#takvim-odul').count()) === 0, '0. bölüm bitmeden Günlük Ödül göründü');
    await q.context().close();
  } catch (e) {
    hatalar.push(`Günlük Ödül denemesi yarıda kaldı: ${e.message.split('\n')[0]}`);
  }

  await b.close();
  if (hatalar.length) { console.error('hata-denetimi:\n  - ' + [...new Set(hatalar)].join('\n  - ')); process.exit(1); }
  console.log('Hata denetimi: can 0, hızlı kaydırma ve dokunuş, geri alınan saat, balon rozetleri, Baştan Başla sorusu, Günlük Ödül doğru.');
})();
