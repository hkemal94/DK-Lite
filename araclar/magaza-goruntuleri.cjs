// Google Play telefon ekran görüntüleri (22 Aralık 2026): altı sahne, üç dil, 1080 × 1920 JPEG
// (360 × 640 telefon görünümü, 3 kat yoğunluk). Oyunun gerçek ekranları; üstüne yazı, çerçeve eklenmez.
// Üç dil aynı betik, aynı kayıt, aynı tarihle çekilir: docs/magaza/gorseller/google-play-1080x1920/<dil>/.
//
// Çalıştırma (oyun derlenmiş ve önizleme açık olmalı):
//   npm run build && npx vite preview --port 4610 &
//   node araclar/magaza-goruntuleri.cjs            (DIL='pt' yalnız bir dil; ADRES ve CIKTI değiştirilebilir)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ADRES = process.env.ADRES || 'http://localhost:4610/?denetim';
const CIKTI = process.env.CIKTI || path.join(__dirname, '..', 'docs', 'magaza', 'gorseller', 'google-play-1080x1920');
const DILLER = process.env.DIL ? process.env.DIL.split(',') : ['tr', 'en', 'pt'];
const SON = require('../src/veri/oyun-ayarlari.json').bolumSayisi;
// 14 Aralık'taki çekimle aynı gün (giriş ekranında Aralık görünümü, takvimde Aralık).
const TARIH = '2026-12-14';
const simdi = new Date();
const BUGUN = `${simdi.getFullYear()}-${String(simdi.getMonth() + 1).padStart(2, '0')}-${String(simdi.getDate()).padStart(2, '0')}`;

// Kayıt: ilk `gecilen` bölüm 3 yıldızlı; günlük ödül o gün alınmış, para oyundaki kazançla mümkün değerlerde.
function kayit(gecilen, para, ek = {}) {
  const yildizlar = new Array(SON).fill(0).map((_, i) => (i < gecilen ? 3 : 0));
  return {
    'dk-lite-ogretici': '1',
    'dk-lite-kayit': JSON.stringify({ acik: gecilen + 1, yildizlar }),
    'dk-lite-yardim': JSON.stringify({
      adet: { 'bant-bosalt': 1, karistir: 1, 'sabir-durdur': 1, 'fazla-bant': 1, 'ek-sutun': 1 },
      seri: 0,
      gunlukSira: 2,
      gunlukTarih: BUGUN, // günlük ödül telefonun gerçek gününe bakar; penceresi çekimi kapatmasın
    }),
    'dk-lite-koleksiyon': JSON.stringify({ para, kostumler: ['klasik', 'maras'], kostum: 'klasik', eskiYildizParasi: true, ...ek }),
    'dk-lite-deneme-tarih': TARIH,
    // Günün reklam hakkı kullanılmış: Mağaza'daki "+25" düğmesi görünmez (web'de reklam işareti yok, telefonda var;
    // görüntü yanıltmasın, miktar da DENEME).
    'dk-lite-reklam': JSON.stringify({ gun: TARIH, sayi: { para: 99 }, son: {} }),
  };
}

// [dosya, kayıt, yapılacak (sayfada çalışır), bekleme ms, sonra dokunulacak sütunlar]
const SAHNELER = [
  ['01-giris', kayit(17, 510), '', 900],
  ['02-oyun', kayit(22, 660), 'o.bolumBaslat(23)', 4500, [1, 0, 1]],
  ['03-bolumler', kayit(17, 510), "o.listeAc('giris')", 900],
  ['04-gunluk', { ...kayit(44, 1320), 'dk-lite-gunluk-bolum': JSON.stringify(['2026-12-08', '2026-12-10', '2026-12-12', '2026-12-13']) }, 'o.gunlukTakvimAc()', 900],
  ['05-magaza', kayit(100, 2220, { kostum: 'maras' }), "o.magazaAc('kostum')", 900],
  ['06-album', kayit(300, 2220), "o.albumAc('kart')", 900],
];

(async () => {
  const tarayici = await chromium.launch();
  for (const dil of DILLER) {
    fs.mkdirSync(path.join(CIKTI, dil), { recursive: true });
    for (const [dosya, k, yap, bekle, sutunlar = []] of SAHNELER) {
      const sayfa = await tarayici.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
      // Aynı dizilim ve müşteriler: rastgelelik her sahnede aynı yerden başlar.
      await sayfa.addInitScript(() => {
        let s = 20261214;
        window.zarBasa = () => { s = 20261214; };
        Math.random = () => {
          s = (s + 0x6d2b79f5) | 0;
          let x = Math.imul(s ^ (s >>> 15), 1 | s);
          x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
          return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
        };
      });
      await sayfa.goto(ADRES);
      await sayfa.evaluate((kk) => {
        localStorage.clear();
        for (const [a, d] of Object.entries(kk)) localStorage.setItem(a, d);
      }, { ...k, 'dk-lite-dil': dil });
      await sayfa.reload();
      await sayfa.waitForTimeout(500);
      if (yap) await sayfa.evaluate(`(() => { const o = window.dkLite; window.zarBasa(); ${yap}; })()`);
      await sayfa.waitForTimeout(bekle);
      for (const s of sutunlar) {
        await sayfa.locator('.sutun').nth(s).tap();
        await sayfa.waitForTimeout(700);
      }
      await sayfa.screenshot({ path: path.join(CIKTI, dil, `${dosya}.jpg`), type: 'jpeg', quality: 90 });
      await sayfa.close();
      console.log(`${dil}/${dosya}.jpg`);
    }
  }
  await tarayici.close();
})();
